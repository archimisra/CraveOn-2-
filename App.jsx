import { useCallback, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import useLocalStorage from './hooks/useLocalStorage.js'
import { useToast } from './context/ToastContext.jsx'
import { recipes } from './data/recipes.js'
import {
  Navbar, Hero, Cuisines, RecipeFinder, FeaturedRecipes, RecipeDetails,
  Reviews, NutritionTracker, GroceryList, Footer, AuthModal,
} from './components/CraveOnSections.jsx'
import './App.css'

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error(`Unable to save ${key} in localStorage:`, error)
  }
}

function App() {
  const navigate = useNavigate()
  const { recipeId } = useParams()
  const showToast = useToast()
  const [favorites, setFavorites] = useLocalStorage('craveonFavorites', [])
  const [groceryList, setGroceryList] = useLocalStorage('craveonGroceryList', [])
  const [selectedRecipe, setSelectedRecipe] = useState(() =>
    recipeId ? recipes.find((recipe) => recipe.id === Number(recipeId)) || null : null,
  )
  const [cuisineFilter, setCuisineFilter] = useState('All')
  const [finderAnswers, setFinderAnswers] = useState(null)
  const [showFinder, setShowFinder] = useState(false)
  const [showAuth, setShowAuth] = useState(false)
  const [user, setUser] = useLocalStorage('craveonUser', null)

  useEffect(() => {
    document.title = selectedRecipe ? `${selectedRecipe.name} | CraveOn` : 'CraveOn | Recipe Discovery'
  }, [selectedRecipe])

  useEffect(() => {
    if (!recipeId) {
      setSelectedRecipe(null)
      return
    }
    const matchingRecipe = recipes.find((recipe) => recipe.id === Number(recipeId))
    if (matchingRecipe) setSelectedRecipe(matchingRecipe)
    else navigate('/', { replace: true })
  }, [recipeId, navigate])

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === 'Escape') setShowAuth(false)
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [])

  const toggleFavorite = useCallback((recipe) => {
    const exists = favorites.some((item) => item.id === recipe.id)
    const updated = exists
      ? favorites.filter((item) => item.id !== recipe.id)
      : [...favorites, recipe]
    setFavorites(updated)
    saveStorage('craveonFavorites', updated)
    showToast(exists ? 'Removed from favourites' : 'Added to favourites')
  }, [favorites, setFavorites, showToast])

  const addIngredients = useCallback((recipe) => {
    const updated = [...groceryList]
    recipe.ingredients.forEach((ingredient) => {
      const exists = updated.some((item) => item.ingredient === ingredient)
      if (!exists) {
        updated.push({
          id: `${recipe.id}-${ingredient}`,
          ingredient,
          recipeName: recipe.name,
          checked: false,
        })
      }
    })
    setGroceryList(updated)
    saveStorage('craveonGroceryList', updated)
    showToast('Ingredients added to your grocery list')
  }, [groceryList, setGroceryList, showToast])

  const openRecipe = useCallback((recipe) => {
    setSelectedRecipe(recipe)
    navigate(`/recipe/${recipe.id}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [navigate])

  function closeRecipe() {
    setSelectedRecipe(null)
    navigate('/')
    setTimeout(() => document.getElementById('recipes')?.scrollIntoView({ behavior: 'smooth' }), 0)
  }

  function startFinder() {
    setSelectedRecipe(null)
    navigate('/')
    setShowFinder(true)
    setFinderAnswers(null)
    setTimeout(() => document.getElementById('recipe-finder')?.scrollIntoView({ behavior: 'smooth' }), 0)
  }

  function chooseCuisine(cuisine) {
    setCuisineFilter(cuisine)
    setFinderAnswers(null)
    setShowFinder(false)
    setTimeout(() => document.getElementById('recipes')?.scrollIntoView({ behavior: 'smooth' }), 0)
  }

  function logout() {
    setUser(null)
    localStorage.removeItem('craveonUser')
    showToast('You have been logged out')
  }

  function login(nextUser) {
    setUser(nextUser)
    saveStorage('craveonUser', nextUser)
    showToast('Welcome to CraveOn!')
  }

  return (
    <>
      <Navbar user={user} onLogin={() => setShowAuth(true)} onLogout={logout} />
      <main>
        <Hero onTryRecipes={startFinder} />
        <Cuisines onCuisine={chooseCuisine} />

        {showFinder && (
          <RecipeFinder
            onChoose={(answers) => {
              setFinderAnswers(answers)
              setCuisineFilter('All')
              setShowFinder(false)
              setTimeout(() => document.getElementById('recipes')?.scrollIntoView({ behavior: 'smooth' }), 0)
            }}
            onClose={() => setShowFinder(false)}
          />
        )}

        {selectedRecipe ? (
          <RecipeDetails
            recipe={selectedRecipe}
            onBack={closeRecipe}
            onAddIngredients={addIngredients}
            onFavorite={toggleFavorite}
            favorites={favorites}
          />
        ) : (
          <FeaturedRecipes
            favorites={favorites}
            onFavorite={toggleFavorite}
            onDetails={openRecipe}
            onAddIngredients={addIngredients}
            cuisineFilter={cuisineFilter}
            setCuisineFilter={setCuisineFilter}
            finderAnswers={finderAnswers}
            clearFinder={() => setFinderAnswers(null)}
          />
        )}

        <Reviews recipes={recipes} />
        <NutritionTracker />
        <GroceryList groceryList={groceryList} setGroceryList={setGroceryList} />
      </main>
      <Footer />
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} onLogin={login} />}
    </>
  )
}


export default App
