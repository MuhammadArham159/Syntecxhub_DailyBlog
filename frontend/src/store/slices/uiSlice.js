import { createSlice } from '@reduxjs/toolkit'

const saved = localStorage.getItem('dailyblog_theme') || 'light'
if (saved === 'dark') document.documentElement.classList.add('dark')

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    theme: saved,
    searchOpen: false,
    mobileMenuOpen: false,
    categories: [],
    categoriesLoading: false,
  },
  reducers: {
    toggleTheme(state) {
      const next = state.theme === 'light' ? 'dark' : 'light'
      state.theme = next
      localStorage.setItem('dailyblog_theme', next)
      if (next === 'dark') {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    },
    setTheme(state, action) {
      state.theme = action.payload
      localStorage.setItem('dailyblog_theme', action.payload)
      if (action.payload === 'dark') {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    },
    openSearch(state) { state.searchOpen = true },
    closeSearch(state) { state.searchOpen = false },
    toggleMobileMenu(state) { state.mobileMenuOpen = !state.mobileMenuOpen },
    closeMobileMenu(state) { state.mobileMenuOpen = false },
    setCategories(state, action) { state.categories = action.payload },
    setCategoriesLoading(state, action) { state.categoriesLoading = action.payload },
  },
})

export const {
  toggleTheme, setTheme, openSearch, closeSearch,
  toggleMobileMenu, closeMobileMenu, setCategories, setCategoriesLoading,
} = uiSlice.actions
export default uiSlice.reducer