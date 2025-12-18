import React, { useState, useCallback, useEffect } from 'react';
import { Plus, Camera, Palette, FolderOpen, Lightbulb, X, Sparkles, Package, Search, AlertTriangle, Bell, Filter, Heart, Moon, Sun, ShoppingBag, Edit3, Minus, Check, ChevronRight, Trash2, History, RotateCcw, Scissors } from 'lucide-react';

// ============================================
// CONSTANTS & DATA
// ============================================

const CATEGORIES = [
  { id: 'tissu', label: 'Tissus', icon: '🧵', gradient: 'from-rose-200 to-pink-100', gradientDark: 'from-rose-900/50 to-pink-900/30' },
  { id: 'fil', label: 'Fils & Laines', icon: '🪡', gradient: 'from-violet-200 to-purple-100', gradientDark: 'from-violet-900/50 to-purple-900/30' },
  { id: 'mercerie', label: 'Mercerie', icon: '✂️', gradient: 'from-sky-200 to-blue-100', gradientDark: 'from-sky-900/50 to-blue-900/30' },
  { id: 'broderie', label: 'Broderie', icon: '🌸', gradient: 'from-amber-200 to-yellow-100', gradientDark: 'from-amber-900/50 to-yellow-900/30' },
];

const COLORS = [
  { id: 'blanc', label: 'Blanc/Crème', hex: '#FAF7F2', hexDark: '#E8E4DC', ring: 'ring-stone-300' },
  { id: 'beige', label: 'Beige/Naturel', hex: '#E8DFD4', hexDark: '#D4C9BC', ring: 'ring-stone-400' },
  { id: 'rose', label: 'Rose', hex: '#F2B5C8', hexDark: '#E89AB2', ring: 'ring-pink-400' },
  { id: 'rouge', label: 'Rouge', hex: '#D4736A', hexDark: '#C45F55', ring: 'ring-red-400' },
  { id: 'orange', label: 'Orange', hex: '#E9A87C', hexDark: '#E0956A', ring: 'ring-orange-400' },
  { id: 'jaune', label: 'Jaune', hex: '#F0D9A0', hexDark: '#E8CD88', ring: 'ring-yellow-400' },
  { id: 'vert', label: 'Vert', hex: '#9BBF9B', hexDark: '#88B088', ring: 'ring-green-400' },
  { id: 'bleu', label: 'Bleu', hex: '#8FBCD4', hexDark: '#7AAFC9', ring: 'ring-blue-400' },
  { id: 'violet', label: 'Violet', hex: '#B8A5C7', hexDark: '#A894B8', ring: 'ring-purple-400' },
  { id: 'marron', label: 'Marron', hex: '#A68B6A', hexDark: '#967B5A', ring: 'ring-amber-600' },
  { id: 'gris', label: 'Gris', hex: '#B5B5B5', hexDark: '#9A9A9A', ring: 'ring-gray-400' },
  { id: 'noir', label: 'Noir', hex: '#4A4A4A', hexDark: '#3A3A3A', ring: 'ring-gray-600' },
  { id: 'multicolore', label: 'Multicolore', hex: 'conic-gradient(from 0deg, #F2B5C8, #F0D9A0, #9BBF9B, #8FBCD4, #B8A5C7, #F2B5C8)', hexDark: 'conic-gradient(from 0deg, #E89AB2, #E8CD88, #88B088, #7AAFC9, #A894B8, #E89AB2)', ring: 'ring-pink-300' },
];

const LOW_STOCK_THRESHOLDS = {
  tissu: { value: 30, unit: 'cm' },
  fil: { value: 1, unit: 'écheveau' },
  mercerie: { value: 2, unit: 'pièces' },
  broderie: { value: 1, unit: 'écheveau' },
};

const SAMPLE_ITEMS = [
  { id: 's1', name: 'Coton fleuri liberty', category: 'tissu', color: 'rose', quantity: '50 cm', stockValue: 50, stockUnit: 'cm', notes: 'Marché Saint-Pierre', image: null, lowStock: false, history: [{ date: new Date().toISOString(), action: 'Création', value: 50 }] },
  { id: 's2', name: 'Lin naturel épais', category: 'tissu', color: 'beige', quantity: '1 m', stockValue: 100, stockUnit: 'cm', notes: '', image: null, lowStock: false, history: [{ date: new Date().toISOString(), action: 'Création', value: 100 }] },
  { id: 's3', name: 'Fil DMC 321', category: 'broderie', color: 'rouge', quantity: '2 écheveaux', stockValue: 2, stockUnit: 'écheveau', notes: 'Rouge vif', image: null, lowStock: false, history: [{ date: new Date().toISOString(), action: 'Création', value: 2 }] },
  { id: 's4', name: 'Fil DMC Blanc', category: 'broderie', color: 'blanc', quantity: '1 écheveau', stockValue: 1, stockUnit: 'écheveau', notes: '', image: null, lowStock: true, history: [{ date: new Date().toISOString(), action: 'Création', value: 1 }] },
  { id: 's5', name: 'Fermeture éclair 20cm', category: 'mercerie', color: 'noir', quantity: '2', stockValue: 2, stockUnit: 'pièces', notes: 'Invisible', image: null, lowStock: true, history: [{ date: new Date().toISOString(), action: 'Création', value: 2 }] },
  { id: 's6', name: 'Velours côtelé', category: 'tissu', color: 'vert', quantity: '25 cm', stockValue: 25, stockUnit: 'cm', notes: 'Reste du coussin', image: null, lowStock: true, history: [{ date: new Date().toISOString(), action: 'Création', value: 25 }] },
];

const PROJECT_SUGGESTIONS = [
  { id: 1, name: 'Chouchou en tissu', difficulty: 'Débutant', time: '20min', requires: { tissu: { min: 15, unit: 'cm' } }, description: 'Rapide et gratifiant pour débuter !', colors: ['any'], tags: ['couture', 'accessoire', 'rapide'] },
  { id: 2, name: 'Pochette zippée', difficulty: 'Débutant', time: '1h', requires: { tissu: { min: 30, unit: 'cm' }, mercerie: { min: 1, unit: 'pièces', detail: 'fermeture éclair' } }, description: 'Parfait pour utiliser vos chutes !', colors: ['any'], tags: ['couture', 'accessoire'] },
  { id: 3, name: 'Marque-page brodé', difficulty: 'Débutant', time: '30min', requires: { broderie: { min: 1, unit: 'écheveau' } }, description: 'Idéal pour les points de base.', colors: ['any'], tags: ['broderie', 'rapide'] },
  { id: 4, name: 'Lingettes démaquillantes', difficulty: 'Débutant', time: '45min', requires: { tissu: { min: 30, unit: 'cm' } }, description: 'Écolo et économique.', colors: ['any'], tags: ['couture', 'zéro-déchet'] },
  { id: 5, name: 'Tote bag express', difficulty: 'Débutant', time: '2h', requires: { tissu: { min: 100, unit: 'cm' } }, description: 'Un classique indémodable.', colors: ['any'], tags: ['couture', 'sac'] },
  { id: 6, name: 'Coussin 40x40', difficulty: 'Débutant+', time: '1h30', requires: { tissu: { min: 50, unit: 'cm' }, mercerie: { min: 1, unit: 'pièces', detail: 'fermeture éclair' } }, description: 'Apprenez la pose de zip invisible.', colors: ['any'], tags: ['couture', 'déco'] },
  { id: 7, name: 'Cercle brodé décoratif', difficulty: 'Débutant+', time: '2h', requires: { tissu: { min: 25, unit: 'cm' }, broderie: { min: 2, unit: 'écheveau' } }, description: 'Joli projet mural.', colors: ['any'], tags: ['broderie', 'déco'] },
  { id: 8, name: 'Headband', difficulty: 'Débutant', time: '30min', requires: { tissu: { min: 20, unit: 'cm' } }, description: 'Accessoire tendance.', colors: ['any'], tags: ['couture', 'accessoire'] },
  { id: 9, name: 'Sac à pain', difficulty: 'Débutant', time: '1h', requires: { tissu: { min: 60, unit: 'cm' } }, description: 'Gardez votre pain frais.', colors: ['any'], tags: ['couture', 'zéro-déchet'] },
  { id: 10, name: 'Trousse de toilette', difficulty: 'Débutant+', time: '2h', requires: { tissu: { min: 50, unit: 'cm' }, mercerie: { min: 1, unit: 'pièces', detail: 'fermeture éclair' } }, description: 'Trousse doublée pratique.', colors: ['any'], tags: ['couture', 'accessoire'] },
];

const DIFFICULTY_LEVELS = ['Débutant', 'Débutant+', 'Intermédiaire', 'Avancé'];

// ============================================
// MAIN COMPONENT
// ============================================

export default function MaMercerie() {
  const [darkMode, setDarkMode] = useState(false);
  const [items, setItems] = useState(SAMPLE_ITEMS);
  const [shoppingList, setShoppingList] = useState([]);
  const [view, setView] = useState('home');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showShoppingModal, setShowShoppingModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [addMode, setAddMode] = useState('manual');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [showLowStockOnly, setShowLowStockOnly] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [projectDifficultyFilter, setProjectDifficultyFilter] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showQuantityPopup, setShowQuantityPopup] = useState(false);
  const [itemToAdd, setItemToAdd] = useState(null);
  const [quantityToAdd, setQuantityToAdd] = useState('');
  
  const [newItem, setNewItem] = useState({
    name: '',
    category: 'tissu',
    color: 'blanc',
    quantity: '',
    stockValue: '',
    stockUnit: 'cm',
    notes: '',
    image: null,
    lowStock: false
  });

  // Theme classes
  const theme = {
    bg: darkMode ? 'bg-stone-950' : 'bg-[#FBF9F7]',
    card: darkMode ? 'bg-stone-900/90' : 'bg-white/90',
    cardSolid: darkMode ? 'bg-stone-900' : 'bg-white',
    cardHover: darkMode ? 'hover:bg-stone-800/90' : 'hover:bg-white',
    border: darkMode ? 'border-stone-800' : 'border-stone-100',
    text: darkMode ? 'text-stone-100' : 'text-stone-700',
    textMuted: darkMode ? 'text-stone-400' : 'text-stone-500',
    textLight: darkMode ? 'text-stone-500' : 'text-stone-400',
    input: darkMode ? 'bg-stone-800 border-stone-700 text-stone-100 placeholder:text-stone-500' : 'bg-stone-50 border-stone-100 text-stone-700 placeholder:text-stone-300',
    gradient: darkMode ? 'from-stone-900 via-stone-950 to-stone-900' : 'from-violet-100/80 via-pink-50/80 to-rose-100/80',
  };

  // Handlers
  const handleImageUpload = useCallback((e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => setNewItem(prev => ({ ...prev, image: event.target.result }));
      reader.readAsDataURL(file);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => setNewItem(prev => ({ ...prev, image: event.target.result }));
      reader.readAsDataURL(file);
    }
  }, []);

  const addItem = () => {
    if (newItem.name.trim()) {
      const threshold = LOW_STOCK_THRESHOLDS[newItem.category];
      const isLowStock = newItem.stockValue && threshold ? parseFloat(newItem.stockValue) <= threshold.value : false;
      const quantity = newItem.stockValue ? `${newItem.stockValue} ${newItem.stockUnit}` : '';
      setItems(prev => [...prev, { 
        ...newItem, 
        id: Date.now().toString(), 
        lowStock: isLowStock,
        quantity,
        history: [{ date: new Date().toISOString(), action: 'Création', value: parseFloat(newItem.stockValue) || 0 }]
      }]);
      setNewItem({ name: '', category: 'tissu', color: 'blanc', quantity: '', stockValue: '', stockUnit: 'cm', notes: '', image: null, lowStock: false });
      setShowAddModal(false);
    }
  };

  const deleteItem = (id) => setItems(prev => prev.filter(item => item.id !== id));

  const openEditModal = (item) => {
    setEditingItem({ ...item });
    setShowEditModal(true);
  };

  const saveEdit = () => {
    if (editingItem) {
      const threshold = LOW_STOCK_THRESHOLDS[editingItem.category];
      const isLowStock = editingItem.stockValue && threshold ? parseFloat(editingItem.stockValue) <= threshold.value : false;
      const quantity = editingItem.stockValue ? `${editingItem.stockValue} ${editingItem.stockUnit}` : '';
      
      setItems(prev => prev.map(item => 
        item.id === editingItem.id 
          ? { ...editingItem, lowStock: isLowStock, quantity }
          : item
      ));
      setShowEditModal(false);
      setEditingItem(null);
    }
  };

  const adjustQuantity = (itemId, adjustment) => {
    setItems(prev => prev.map(item => {
      if (item.id === itemId) {
        const newValue = Math.max(0, (item.stockValue || 0) + adjustment);
        const threshold = LOW_STOCK_THRESHOLDS[item.category];
        const isLowStock = threshold ? newValue <= threshold.value : false;
        const newHistory = [...(item.history || []), {
          date: new Date().toISOString(),
          action: adjustment > 0 ? 'Ajout' : 'Utilisation',
          value: adjustment,
          newTotal: newValue
        }];
        return {
          ...item,
          stockValue: newValue,
          quantity: `${newValue} ${item.stockUnit}`,
          lowStock: isLowStock,
          history: newHistory
        };
      }
      return item;
    }));
  };

  // Shopping list functions
  const openQuantityPopup = (item, suggestedQty = null) => {
    setItemToAdd(item);
    setQuantityToAdd(suggestedQty ? String(suggestedQty) : String(item.stockValue || 1));
    setShowQuantityPopup(true);
  };

  const confirmAddToShoppingList = () => {
    if (itemToAdd && quantityToAdd) {
      const qty = parseFloat(quantityToAdd) || 1;
      const unit = itemToAdd.stockUnit || 'pièces';
      setShoppingList(prev => [...prev, { 
        ...itemToAdd, 
        id: Date.now().toString(),
        stockValue: qty,
        quantity: `${qty} ${unit}`,
        toBuy: true 
      }]);
      setShowQuantityPopup(false);
      setItemToAdd(null);
      setQuantityToAdd('');
    }
  };

  const addToShoppingList = (item) => {
    const existing = shoppingList.find(i => i.name === item.name && i.category === item.category);
    if (!existing) {
      openQuantityPopup(item);
    }
  };

  const removeFromShoppingList = (id) => {
    setShoppingList(prev => prev.filter(item => item.id !== id));
  };

  const addMissingToShoppingList = (project) => {
    const missing = getMissingForProject(project);
    if (missing.length > 0) {
      const m = missing[0]; // Start with first missing item
      const itemToAddData = {
        name: m.detail || `${CATEGORIES.find(c => c.id === m.category)?.label}`,
        category: m.category,
        stockUnit: m.unit,
        detail: m.detail,
        forProject: project.name,
      };
      openQuantityPopup(itemToAddData, m.deficit);
    }
  };

  // Computed values
  const lowStockItems = items.filter(item => item.lowStock);
  const hasActiveFilters = selectedCategory || selectedColor || showLowStockOnly;

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || item.category === selectedCategory;
    const matchesColor = !selectedColor || item.color === selectedColor;
    const matchesLowStock = !showLowStockOnly || item.lowStock;
    return matchesSearch && matchesCategory && matchesColor && matchesLowStock;
  });

  const clearAllFilters = () => {
    setSelectedCategory(null);
    setSelectedColor(null);
    setShowLowStockOnly(false);
  };

  const getTotalStock = (category) => {
    return items.filter(i => i.category === category).reduce((sum, i) => {
      let val = i.stockValue || 0;
      if (i.stockUnit === 'm') val *= 100;
      return sum + val;
    }, 0);
  };

  const getCategoryStock = () => ({
    tissu: getTotalStock('tissu'),
    broderie: getTotalStock('broderie'),
    mercerie: items.filter(i => i.category === 'mercerie').reduce((sum, i) => sum + (i.stockValue || 0), 0),
  });

  const getAvailableProjects = () => {
    const categoryStock = getCategoryStock();
    return PROJECT_SUGGESTIONS.filter(project => {
      const hasStock = Object.entries(project.requires).every(([cat, req]) => {
        const available = categoryStock[cat] || 0;
        let required = req.min;
        if (cat === 'tissu' && req.unit === 'm') required *= 100;
        return available >= required;
      });
      const matchesDifficulty = !projectDifficultyFilter || project.difficulty === projectDifficultyFilter;
      return hasStock && matchesDifficulty;
    });
  };

  const getMissingForProject = (project) => {
    const categoryStock = getCategoryStock();
    const missing = [];
    Object.entries(project.requires).forEach(([cat, req]) => {
      const available = categoryStock[cat] || 0;
      let required = req.min;
      if (cat === 'tissu' && req.unit === 'm') required *= 100;
      if (available < required) {
        missing.push({
          category: cat,
          needed: req.min,
          unit: req.unit,
          deficit: Math.ceil(required - available),
          detail: req.detail
        });
      }
    });
    return missing;
  };

  const canMakeProject = (project) => getMissingForProject(project).length === 0;

  const getCategoryCount = (categoryId) => items.filter(i => i.category === categoryId).length;
  const getColorCount = (colorId) => items.filter(i => i.color === colorId).length;

  // ============================================
  // RENDER
  // ============================================
  
  return (
    <div className={`min-h-screen ${theme.bg} transition-colors duration-500`}>
      {/* Background gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {darkMode ? (
          <>
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-rose-950/20 via-transparent to-transparent rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-violet-950/20 via-transparent to-transparent rounded-full blur-3xl" />
          </>
        ) : (
          <>
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-rose-100/40 via-transparent to-transparent rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-violet-100/30 via-transparent to-transparent rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-amber-50/20 via-pink-50/20 to-violet-50/20 rounded-full blur-3xl" />
          </>
        )}
      </div>

      {/* Main container */}
      <div className="relative max-w-lg mx-auto px-4 pb-24">
        
        {/* Header */}
        <header className="pt-8 pb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${darkMode ? 'from-rose-500 via-pink-500 to-violet-500' : 'from-rose-300 via-pink-200 to-violet-200'} flex items-center justify-center shadow-lg ${darkMode ? 'shadow-rose-500/20' : 'shadow-rose-200/50'}`}>
                {/* Custom thread spool icon */}
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="8" y="2" width="8" height="4" rx="1" />
                  <rect x="6" y="6" width="12" height="12" rx="2" />
                  <rect x="8" y="18" width="8" height="4" rx="1" />
                  <line x1="10" y1="9" x2="10" y2="15" />
                  <line x1="12" y1="8" x2="12" y2="16" />
                  <line x1="14" y1="9" x2="14" y2="15" />
                </svg>
              </div>
              <div>
                <h1 className={`text-xl font-semibold ${theme.text} tracking-tight`}>Ma Mercerie</h1>
                <p className={`text-xs ${theme.textLight}`}>{items.length} articles dans votre collection</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {/* Dark mode toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2.5 rounded-xl transition-all duration-300 ${darkMode ? 'bg-stone-800 text-amber-400' : 'bg-white/80 text-stone-400 hover:text-amber-500'} shadow-sm`}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Shopping list */}
              <button
                onClick={() => setShowShoppingModal(true)}
                className={`relative p-2.5 rounded-xl transition-all duration-300 ${theme.card} ${theme.textMuted} shadow-sm hover:scale-105`}
              >
                <ShoppingBag className="w-5 h-5" />
                {shoppingList.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-emerald-400 to-teal-400 text-white text-[10px] font-medium rounded-full flex items-center justify-center shadow-lg">
                    {shoppingList.length}
                  </span>
                )}
              </button>

              {/* Notifications */}
              {lowStockItems.length > 0 && (
                <div className="relative">
                  <button
                    onClick={() => setShowNotifications(!showNotifications)}
                    className={`relative p-2.5 rounded-xl transition-all duration-300 ${
                      showNotifications ? (darkMode ? 'bg-amber-900/50 text-amber-400' : 'bg-amber-100 text-amber-600') : `${theme.card} ${theme.textMuted}`
                    } shadow-sm`}
                  >
                    <Bell className="w-5 h-5" />
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-amber-400 to-orange-400 text-white text-[10px] font-medium rounded-full flex items-center justify-center shadow-lg">
                      {lowStockItems.length}
                    </span>
                  </button>
                  
                  {showNotifications && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                      <div className={`absolute right-0 top-full mt-3 w-80 ${theme.cardSolid} backdrop-blur-xl rounded-3xl shadow-2xl ${darkMode ? 'shadow-black/30' : 'shadow-stone-200/50'} border ${theme.border} z-50 overflow-hidden`}>
                        <div className={`${darkMode ? 'bg-amber-900/30' : 'bg-gradient-to-r from-amber-50 to-orange-50'} px-5 py-4 border-b ${darkMode ? 'border-amber-800/30' : 'border-amber-100/50'}`}>
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-orange-400 flex items-center justify-center">
                              <AlertTriangle className="w-4 h-4 text-white" />
                            </div>
                            <div>
                              <h3 className={`font-medium ${theme.text}`}>Stock bas</h3>
                              <p className={`text-xs ${darkMode ? 'text-amber-400' : 'text-amber-600'}`}>{lowStockItems.length} article{lowStockItems.length > 1 ? 's' : ''} à réapprovisionner</p>
                            </div>
                          </div>
                        </div>
                        <div className="max-h-64 overflow-y-auto">
                          {lowStockItems.map((item, i) => {
                            const category = CATEGORIES.find(c => c.id === item.category);
                            const color = COLORS.find(c => c.id === item.color);
                            return (
                              <div key={item.id} className={`px-5 py-3 flex items-center gap-3 ${darkMode ? 'hover:bg-stone-800/50' : 'hover:bg-amber-50/50'} transition-colors ${i !== lowStockItems.length - 1 ? `border-b ${theme.border}` : ''}`}>
                                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg" style={{ background: darkMode ? color?.hexDark : color?.hex }}>
                                  {category?.icon}
                                </div>
                                <div className="flex-grow min-w-0">
                                  <p className={`font-medium ${theme.text} text-sm truncate`}>{item.name}</p>
                                  <p className={`text-xs ${darkMode ? 'text-amber-400' : 'text-amber-600'}`}>{item.quantity || 'Non défini'}</p>
                                </div>
                                <button
                                  onClick={() => addToShoppingList(item)}
                                  className={`p-1.5 rounded-lg ${darkMode ? 'hover:bg-emerald-900/30 text-emerald-400' : 'hover:bg-emerald-50 text-emerald-500'} transition-colors`}
                                  title="Ajouter à la liste de courses"
                                >
                                  <ShoppingBag className="w-4 h-4" />
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
              
              {/* Add button */}
              <button
                onClick={() => setShowAddModal(true)}
                className={`p-2.5 rounded-xl bg-gradient-to-r from-rose-400 to-pink-400 text-white shadow-lg ${darkMode ? 'shadow-rose-500/20' : 'shadow-rose-300/50'} hover:shadow-xl hover:scale-105 transition-all duration-300`}
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="mt-6 relative">
            <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 ${theme.textLight}`} />
            <input
              type="text"
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-11 pr-12 py-3.5 ${theme.card} backdrop-blur-sm border ${theme.border} rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent ${theme.text} placeholder:${theme.textLight} shadow-sm transition-all`}
            />
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-xl transition-all ${
                hasActiveFilters ? (darkMode ? 'bg-rose-900/50 text-rose-400' : 'bg-rose-100 text-rose-500') : `${theme.textLight} hover:${theme.card}`
              }`}
            >
              <Filter className="w-4 h-4" />
            </button>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className={`mt-4 ${theme.card} backdrop-blur-xl rounded-3xl p-5 shadow-lg ${darkMode ? 'shadow-black/20' : 'shadow-stone-100/50'} border ${theme.border} space-y-5`}>
              <div className="flex items-center justify-between">
                <h3 className={`text-sm font-medium ${theme.textMuted}`}>Filtres</h3>
                {hasActiveFilters && (
                  <button onClick={clearAllFilters} className="text-xs text-rose-400 hover:text-rose-500 font-medium">
                    Effacer tout
                  </button>
                )}
              </div>

              <div>
                <label className={`text-xs ${theme.textLight} mb-2 block`}>Catégorie</label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
                      className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                        selectedCategory === cat.id
                          ? `bg-gradient-to-r ${darkMode ? cat.gradientDark : cat.gradient} ${theme.text} shadow-md`
                          : `${darkMode ? 'bg-stone-800 text-stone-400' : 'bg-stone-50 text-stone-500'} hover:opacity-80`
                      }`}
                    >
                      {cat.icon} {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className={`text-xs ${theme.textLight} mb-2 block`}>Couleur</label>
                <div className="flex flex-wrap gap-2">
                  {COLORS.slice(0, 10).map(color => (
                    <button
                      key={color.id}
                      onClick={() => setSelectedColor(selectedColor === color.id ? null : color.id)}
                      className={`w-8 h-8 rounded-full transition-all duration-300 ${
                        selectedColor === color.id ? 'ring-2 ring-offset-2 ' + color.ring + ' scale-110' : 'hover:scale-105'
                      }`}
                      style={{ background: darkMode ? color.hexDark : color.hex }}
                      title={color.label}
                    />
                  ))}
                </div>
              </div>

              <div className={`flex items-center justify-between pt-3 border-t ${theme.border}`}>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <span className={`text-sm ${theme.textMuted}`}>Stock bas uniquement</span>
                </div>
                <button
                  onClick={() => setShowLowStockOnly(!showLowStockOnly)}
                  className={`w-12 h-7 rounded-full transition-all duration-300 ${showLowStockOnly ? 'bg-gradient-to-r from-amber-400 to-orange-400' : (darkMode ? 'bg-stone-700' : 'bg-stone-200')}`}
                >
                  <span className={`block w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-300 ${showLowStockOnly ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>

              {hasActiveFilters && (
                <p className={`text-xs ${theme.textLight} text-center pt-2`}>
                  {filteredItems.length} résultat{filteredItems.length > 1 ? 's' : ''}
                </p>
              )}
            </div>
          )}
        </header>

        {/* Navigation */}
        <nav className="grid grid-cols-4 gap-2 mb-6">
          {[
            { id: 'home', label: 'Collection', icon: Heart },
            { id: 'category', label: 'Catégories', icon: FolderOpen },
            { id: 'color', label: 'Palette', icon: Palette },
            { id: 'suggestions', label: 'Idées', icon: Sparkles },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setView(tab.id)}
              className={`flex flex-col items-center gap-1 px-2 py-2.5 rounded-2xl text-xs font-medium transition-all duration-300 ${
                view === tab.id
                  ? `${theme.cardSolid} ${theme.text} shadow-md ${darkMode ? 'shadow-black/20' : 'shadow-stone-200/50'}`
                  : `${theme.textLight} hover:${theme.textMuted} ${darkMode ? 'hover:bg-stone-800/50' : 'hover:bg-white/50'}`
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Content */}
        <main>
          {/* Home View */}
          {view === 'home' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className={`bg-gradient-to-br ${darkMode ? 'from-rose-900/30 to-pink-900/20' : 'from-rose-100 to-pink-50'} rounded-3xl p-4 border ${darkMode ? 'border-rose-800/30' : 'border-rose-100/50'}`}>
                  <div className={`text-2xl font-bold ${darkMode ? 'text-rose-400' : 'text-rose-500'}`}>{items.length}</div>
                  <div className={`text-xs ${darkMode ? 'text-rose-400/70' : 'text-rose-400'}`}>articles</div>
                </div>
                <div className={`bg-gradient-to-br ${darkMode ? 'from-violet-900/30 to-purple-900/20' : 'from-violet-100 to-purple-50'} rounded-3xl p-4 border ${darkMode ? 'border-violet-800/30' : 'border-violet-100/50'}`}>
                  <div className={`text-2xl font-bold ${darkMode ? 'text-violet-400' : 'text-violet-500'}`}>{getAvailableProjects().length}</div>
                  <div className={`text-xs ${darkMode ? 'text-violet-400/70' : 'text-violet-400'}`}>projets possibles</div>
                </div>
              </div>

              {filteredItems.length === 0 ? (
                <div className="text-center py-16">
                  <div className={`w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br ${darkMode ? 'from-rose-900/30 to-pink-900/20' : 'from-rose-100 to-pink-50'} flex items-center justify-center`}>
                    <Package className={`w-8 h-8 ${darkMode ? 'text-rose-400/50' : 'text-rose-300'}`} />
                  </div>
                  <p className={theme.textLight}>Votre collection est vide</p>
                  <button onClick={() => setShowAddModal(true)} className="text-rose-400 font-medium hover:text-rose-500 mt-4">
                    Ajouter votre premier article
                  </button>
                </div>
              ) : (
                filteredItems.map(item => (
                  <ItemCard 
                    key={item.id} 
                    item={item} 
                    onDelete={deleteItem} 
                    onEdit={openEditModal}
                    onAdjust={adjustQuantity}
                    darkMode={darkMode}
                    theme={theme}
                  />
                ))
              )}
            </div>
          )}

          {/* Category View */}
          {view === 'category' && (
            <div className="grid grid-cols-2 gap-3">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(selectedCategory === cat.id ? null : cat.id);
                    setView('home');
                    setShowFilters(true);
                  }}
                  className={`bg-gradient-to-br ${darkMode ? cat.gradientDark : cat.gradient} rounded-3xl p-5 text-left transition-all duration-300 hover:scale-[1.02] hover:shadow-lg border ${darkMode ? 'border-white/5' : 'border-white/50'}`}
                >
                  <div className="text-3xl mb-2">{cat.icon}</div>
                  <div className={`font-medium ${theme.text}`}>{cat.label}</div>
                  <div className={theme.textMuted}>{getCategoryCount(cat.id)} articles</div>
                </button>
              ))}
            </div>
          )}

          {/* Color View */}
          {view === 'color' && (
            <div className={`${theme.card} backdrop-blur-sm rounded-3xl p-5 border ${theme.border}`}>
              <h3 className={`text-sm font-medium ${theme.textMuted} mb-4`}>Votre palette</h3>
              <div className="grid grid-cols-6 gap-3">
                {COLORS.map(color => {
                  const count = getColorCount(color.id);
                  return (
                    <button
                      key={color.id}
                      onClick={() => {
                        setSelectedColor(selectedColor === color.id ? null : color.id);
                        setView('home');
                        setShowFilters(true);
                      }}
                      className="relative group"
                      title={`${color.label} (${count})`}
                    >
                      <div
                        className="w-full aspect-square rounded-2xl shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:shadow-md"
                        style={{ background: darkMode ? color.hexDark : color.hex }}
                      />
                      {count > 0 && (
                        <span className={`absolute -top-1 -right-1 w-5 h-5 ${theme.cardSolid} ${theme.textMuted} text-[10px] font-medium rounded-full flex items-center justify-center shadow-sm border ${theme.border}`}>
                          {count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Suggestions View */}
          {view === 'suggestions' && (
            <div className="space-y-6">
              {/* Stock breakdown */}
              <div className={`bg-gradient-to-br ${theme.gradient} backdrop-blur-sm rounded-3xl p-5 border ${darkMode ? 'border-white/5' : 'border-white/50'}`}>
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className={`w-5 h-5 ${darkMode ? 'text-violet-400' : 'text-violet-400'}`} />
                  <h2 className={`font-medium ${theme.text}`}>Votre stock</h2>
                </div>
                
                {/* Tissus */}
                <div className={`${darkMode ? 'bg-stone-800/50' : 'bg-white/60'} rounded-2xl p-4 mb-3`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-sm font-medium ${theme.textMuted}`}>🧵 Tissus</span>
                    <span className={`text-lg font-bold ${darkMode ? 'text-rose-400' : 'text-rose-500'}`}>{getTotalStock('tissu')} cm</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(() => {
                      const byColor = items.filter(i => i.category === 'tissu').reduce((acc, item) => {
                        let val = item.stockValue || 0;
                        if (item.stockUnit === 'm') val *= 100;
                        if (!acc[item.color]) acc[item.color] = 0;
                        acc[item.color] += val;
                        return acc;
                      }, {});
                      return Object.entries(byColor).map(([colorId, total]) => {
                        const color = COLORS.find(c => c.id === colorId);
                        return (
                          <div key={colorId} className={`flex items-center gap-1.5 px-2.5 py-1.5 ${darkMode ? 'bg-stone-700/50' : 'bg-white'} rounded-xl shadow-sm`}>
                            <div className="w-4 h-4 rounded-full shadow-inner" style={{ background: darkMode ? color?.hexDark : color?.hex }} />
                            <span className={`text-xs font-medium ${theme.textMuted}`}>{total} cm</span>
                          </div>
                        );
                      });
                    })()}
                  </div>
                </div>

                {/* Broderie */}
                <div className={`${darkMode ? 'bg-stone-800/50' : 'bg-white/60'} rounded-2xl p-4 mb-3`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-sm font-medium ${theme.textMuted}`}>🌸 Broderie</span>
                    <span className={`text-lg font-bold ${darkMode ? 'text-violet-400' : 'text-violet-500'}`}>{getTotalStock('broderie')} éch.</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {items.filter(i => i.category === 'broderie').map(item => {
                      const color = COLORS.find(c => c.id === item.color);
                      return (
                        <div key={item.id} className={`flex items-center gap-1.5 px-2.5 py-1.5 ${darkMode ? 'bg-stone-700/50' : 'bg-white'} rounded-xl shadow-sm`}>
                          <div className="w-4 h-4 rounded-full shadow-inner" style={{ background: darkMode ? color?.hexDark : color?.hex }} />
                          <span className={`text-xs ${theme.textMuted} truncate max-w-[80px]`}>{item.name}</span>
                          <span className={`text-xs font-medium ${theme.text}`}>×{item.stockValue}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Mercerie */}
                <div className={`${darkMode ? 'bg-stone-800/50' : 'bg-white/60'} rounded-2xl p-4`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-sm font-medium ${theme.textMuted}`}>✂️ Mercerie</span>
                    <span className={`text-lg font-bold ${darkMode ? 'text-sky-400' : 'text-sky-500'}`}>{items.filter(i => i.category === 'mercerie').reduce((s,i) => s+(i.stockValue||0), 0)} pcs</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {items.filter(i => i.category === 'mercerie').map(item => {
                      const color = COLORS.find(c => c.id === item.color);
                      return (
                        <div key={item.id} className={`flex items-center gap-1.5 px-2.5 py-1.5 ${darkMode ? 'bg-stone-700/50' : 'bg-white'} rounded-xl shadow-sm`}>
                          <div className="w-4 h-4 rounded-full shadow-inner" style={{ background: darkMode ? color?.hexDark : color?.hex }} />
                          <span className={`text-xs ${theme.textMuted} truncate max-w-[80px]`}>{item.name}</span>
                          <span className={`text-xs font-medium ${theme.text}`}>×{item.stockValue}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Difficulty filter */}
              <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
                {DIFFICULTY_LEVELS.map(level => (
                  <button
                    key={level}
                    onClick={() => setProjectDifficultyFilter(projectDifficultyFilter === level ? null : level)}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                      projectDifficultyFilter === level
                        ? 'bg-gradient-to-r from-rose-400 to-pink-400 text-white shadow-md'
                        : `${theme.cardSolid} ${theme.textMuted} hover:opacity-80`
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>

              {/* Projects */}
              <div className="space-y-3">
                <p className={`text-sm ${theme.textLight}`}>
                  {getAvailableProjects().length} projet{getAvailableProjects().length > 1 ? 's' : ''} réalisable{getAvailableProjects().length > 1 ? 's' : ''}
                </p>
                
                {PROJECT_SUGGESTIONS.filter(p => !projectDifficultyFilter || p.difficulty === projectDifficultyFilter).map(project => {
                  const canMake = canMakeProject(project);
                  const missing = getMissingForProject(project);
                  
                  return (
                    <div
                      key={project.id}
                      className={`${theme.card} backdrop-blur-sm rounded-3xl p-5 border ${canMake ? (darkMode ? 'border-emerald-800/30' : 'border-emerald-200') : theme.border} hover:shadow-lg transition-all duration-300 group`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          {canMake && (
                            <div className="w-6 h-6 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 flex items-center justify-center">
                              <Check className="w-3 h-3 text-white" />
                            </div>
                          )}
                          <h3 className={`font-medium ${theme.text} group-hover:text-rose-500 transition-colors`}>
                            {project.name}
                          </h3>
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          project.difficulty === 'Débutant' ? (darkMode ? 'bg-emerald-900/50 text-emerald-400' : 'bg-emerald-100 text-emerald-600') :
                          project.difficulty === 'Débutant+' ? (darkMode ? 'bg-amber-900/50 text-amber-400' : 'bg-amber-100 text-amber-600') :
                          (darkMode ? 'bg-orange-900/50 text-orange-400' : 'bg-orange-100 text-orange-600')
                        }`}>
                          {project.difficulty}
                        </span>
                      </div>
                      <p className={`text-sm ${theme.textLight} mb-3`}>{project.description}</p>
                      
                      {/* Requirements */}
                      <div className="flex items-center justify-between">
                        <div className="flex gap-2 flex-wrap">
                          {Object.entries(project.requires).map(([cat, req]) => {
                            const category = CATEGORIES.find(c => c.id === cat);
                            const isMissing = missing.some(m => m.category === cat);
                            return (
                              <span key={cat} className={`text-xs px-2 py-1 rounded-lg ${
                                isMissing 
                                  ? (darkMode ? 'bg-rose-900/30 text-rose-400' : 'bg-rose-50 text-rose-500')
                                  : (darkMode ? 'bg-stone-800 text-stone-400' : 'bg-stone-50 text-stone-400')
                              }`}>
                                {category?.icon} {req.min} {req.unit}
                              </span>
                            );
                          })}
                        </div>
                        <span className={`text-xs ${theme.textLight}`}>⏱ {project.time}</span>
                      </div>

                      {/* Missing items */}
                      {!canMake && missing.length > 0 && (
                        <div className={`mt-3 pt-3 border-t ${theme.border}`}>
                          <div className="flex items-center justify-between">
                            <p className={`text-xs ${darkMode ? 'text-rose-400' : 'text-rose-500'}`}>
                              Il vous manque : {missing.map(m => `${m.deficit} ${m.unit} ${m.detail || CATEGORIES.find(c => c.id === m.category)?.label.toLowerCase()}`).join(', ')}
                            </p>
                            <button
                              onClick={() => addMissingToShoppingList(project)}
                              className={`flex items-center gap-1 text-xs font-medium ${darkMode ? 'text-emerald-400 hover:text-emerald-300' : 'text-emerald-600 hover:text-emerald-700'} transition-colors`}
                            >
                              <ShoppingBag className="w-3 h-3" />
                              Ajouter à la liste
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <Modal darkMode={darkMode} theme={theme} onClose={() => {
          setShowAddModal(false);
          setNewItem({ name: '', category: 'tissu', color: 'blanc', quantity: '', stockValue: '', stockUnit: 'cm', notes: '', image: null, lowStock: false });
        }}>
          <h2 className={`text-xl font-semibold ${theme.text} mb-6`}>Ajouter un article</h2>
          
          <div className={`flex gap-2 mb-6 p-1 ${darkMode ? 'bg-stone-800' : 'bg-stone-100'} rounded-2xl`}>
            <button
              onClick={() => setAddMode('manual')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all ${
                addMode === 'manual' ? `${theme.cardSolid} ${theme.text} shadow-sm` : theme.textLight
              }`}
            >
              <Plus className="w-4 h-4" />
              Manuel
            </button>
            <button
              onClick={() => setAddMode('photo')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all ${
                addMode === 'photo' ? `${theme.cardSolid} ${theme.text} shadow-sm` : theme.textLight
              }`}
            >
              <Camera className="w-4 h-4" />
              Photo
            </button>
          </div>

          {addMode === 'photo' && (
            <div onDrop={handleDrop} onDragOver={(e) => e.preventDefault()} className="mb-6">
              {newItem.image ? (
                <div className="relative">
                  <img src={newItem.image} alt="Preview" className="w-full h-48 object-cover rounded-2xl" />
                  <button onClick={() => setNewItem(prev => ({ ...prev, image: null }))} className={`absolute top-3 right-3 p-2 ${theme.card} rounded-xl`}>
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <label className="block cursor-pointer">
                  <div className={`border-2 border-dashed ${darkMode ? 'border-stone-700 hover:border-rose-500' : 'border-stone-200 hover:border-rose-300'} rounded-2xl p-10 text-center transition-colors ${darkMode ? 'bg-stone-800/50' : 'bg-stone-50/50'}`}>
                    <Camera className={`w-10 h-10 ${theme.textLight} mx-auto mb-3`} />
                    <p className={`${theme.textMuted} font-medium`}>Glissez une photo ici</p>
                    <p className={`text-sm ${theme.textLight} mt-1`}>ou cliquez pour sélectionner</p>
                  </div>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
              )}
            </div>
          )}

          <ItemForm item={newItem} setItem={setNewItem} darkMode={darkMode} theme={theme} />

          <button
            onClick={addItem}
            disabled={!newItem.name.trim()}
            className={`w-full mt-6 py-4 bg-gradient-to-r from-rose-400 to-pink-400 text-white rounded-2xl font-medium shadow-lg ${darkMode ? 'shadow-rose-500/20' : 'shadow-rose-300/50'} hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none`}
          >
            Ajouter à ma collection
          </button>
        </Modal>
      )}

      {/* Edit Modal */}
      {showEditModal && editingItem && (
        <Modal darkMode={darkMode} theme={theme} onClose={() => { setShowEditModal(false); setEditingItem(null); }}>
          <h2 className={`text-xl font-semibold ${theme.text} mb-6`}>Modifier l'article</h2>
          
          <ItemForm item={editingItem} setItem={setEditingItem} darkMode={darkMode} theme={theme} />

          {/* History */}
          {editingItem.history && editingItem.history.length > 0 && (
            <div className={`mt-6 pt-4 border-t ${theme.border}`}>
              <div className="flex items-center gap-2 mb-3">
                <History className={`w-4 h-4 ${theme.textLight}`} />
                <h3 className={`text-sm font-medium ${theme.textMuted}`}>Historique</h3>
              </div>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {editingItem.history.slice().reverse().map((entry, i) => (
                  <div key={i} className={`text-xs ${theme.textLight} flex justify-between`}>
                    <span>{entry.action} {entry.value > 0 && entry.action !== 'Création' ? `+${entry.value}` : entry.value < 0 ? entry.value : ''}</span>
                    <span>{new Date(entry.date).toLocaleDateString('fr-FR')}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-3 mt-6">
            <button
              onClick={() => { deleteItem(editingItem.id); setShowEditModal(false); setEditingItem(null); }}
              className={`flex-1 py-4 ${darkMode ? 'bg-rose-900/30 text-rose-400' : 'bg-rose-50 text-rose-500'} rounded-2xl font-medium transition-all hover:opacity-80`}
            >
              Supprimer
            </button>
            <button
              onClick={saveEdit}
              className={`flex-1 py-4 bg-gradient-to-r from-rose-400 to-pink-400 text-white rounded-2xl font-medium shadow-lg transition-all`}
            >
              Enregistrer
            </button>
          </div>
        </Modal>
      )}

      {/* Shopping List Modal */}
      {showShoppingModal && (
        <Modal darkMode={darkMode} theme={theme} onClose={() => setShowShoppingModal(false)}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-400 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className={`text-xl font-semibold ${theme.text}`}>Liste de courses</h2>
              <p className={`text-xs ${theme.textLight}`}>{shoppingList.length} article{shoppingList.length > 1 ? 's' : ''}</p>
            </div>
          </div>

          {shoppingList.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className={`w-12 h-12 ${theme.textLight} mx-auto mb-3 opacity-50`} />
              <p className={theme.textLight}>Votre liste est vide</p>
              <p className={`text-xs ${theme.textLight} mt-2`}>Ajoutez des articles depuis les projets ou les alertes de stock bas</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {shoppingList.map(item => {
                const category = CATEGORIES.find(c => c.id === item.category);
                return (
                  <div key={item.id} className={`${darkMode ? 'bg-stone-800/50' : 'bg-stone-50'} rounded-2xl p-4 flex items-center gap-3`}>
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${darkMode ? category?.gradientDark : category?.gradient} flex items-center justify-center text-lg`}>
                      {category?.icon}
                    </div>
                    <div className="flex-grow min-w-0">
                      <p className={`font-medium ${theme.text} text-sm truncate`}>{item.name}</p>
                      <p className={`text-xs ${theme.textLight}`}>
                        {item.quantity}
                        {item.forProject && <span className={`ml-2 ${darkMode ? 'text-violet-400' : 'text-violet-500'}`}>pour {item.forProject}</span>}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromShoppingList(item.id)}
                      className={`p-2 ${darkMode ? 'hover:bg-stone-700' : 'hover:bg-stone-200'} rounded-xl transition-colors`}
                    >
                      <X className={`w-4 h-4 ${theme.textLight}`} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {shoppingList.length > 0 && (
            <button
              onClick={() => setShoppingList([])}
              className={`w-full mt-4 py-3 ${darkMode ? 'bg-stone-800 text-stone-400' : 'bg-stone-100 text-stone-500'} rounded-2xl font-medium transition-all hover:opacity-80`}
            >
              Vider la liste
            </button>
          )}
        </Modal>
      )}

      {/* Quantity Popup */}
      {showQuantityPopup && itemToAdd && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowQuantityPopup(false)}>
          <div 
            className={`${theme.cardSolid} rounded-3xl w-full max-w-sm shadow-2xl`}
            onClick={e => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${darkMode ? CATEGORIES.find(c => c.id === itemToAdd.category)?.gradientDark : CATEGORIES.find(c => c.id === itemToAdd.category)?.gradient} flex items-center justify-center text-2xl`}>
                  {CATEGORIES.find(c => c.id === itemToAdd.category)?.icon}
                </div>
                <div>
                  <h3 className={`font-semibold ${theme.text}`}>Ajouter à la liste</h3>
                  <p className={`text-sm ${theme.textMuted} truncate max-w-[200px]`}>{itemToAdd.name}</p>
                </div>
              </div>

              <label className={`block text-sm font-medium ${theme.textMuted} mb-3`}>
                Combien voulez-vous en acheter ?
              </label>
              
              <div className="flex gap-3 mb-6">
                <input
                  type="number"
                  value={quantityToAdd}
                  onChange={(e) => setQuantityToAdd(e.target.value)}
                  placeholder="1"
                  autoFocus
                  className={`flex-1 px-4 py-3.5 ${theme.input} border rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-300 text-center text-lg font-medium`}
                />
                <div className={`px-4 py-3.5 ${darkMode ? 'bg-stone-800' : 'bg-stone-100'} rounded-2xl flex items-center ${theme.textMuted}`}>
                  {itemToAdd.stockUnit || 'pièces'}
                </div>
              </div>

              {itemToAdd.forProject && (
                <p className={`text-xs ${theme.textLight} mb-4 text-center`}>
                  Pour le projet : <span className={darkMode ? 'text-violet-400' : 'text-violet-500'}>{itemToAdd.forProject}</span>
                </p>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => { setShowQuantityPopup(false); setItemToAdd(null); setQuantityToAdd(''); }}
                  className={`flex-1 py-3.5 ${darkMode ? 'bg-stone-800 text-stone-400' : 'bg-stone-100 text-stone-500'} rounded-2xl font-medium transition-all hover:opacity-80`}
                >
                  Annuler
                </button>
                <button
                  onClick={confirmAddToShoppingList}
                  disabled={!quantityToAdd || parseFloat(quantityToAdd) <= 0}
                  className="flex-1 py-3.5 bg-gradient-to-r from-emerald-400 to-teal-400 text-white rounded-2xl font-medium shadow-lg transition-all hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Ajouter
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================
// MODAL COMPONENT
// ============================================

function Modal({ children, darkMode, theme, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-end sm:items-center justify-center z-50 p-4" onClick={onClose}>
      <div 
        className={`${theme.cardSolid} backdrop-blur-xl rounded-t-[2rem] sm:rounded-[2rem] w-full max-w-lg max-h-[85vh] overflow-y-auto shadow-2xl`}
        onClick={e => e.stopPropagation()}
      >
        <div className="p-6 relative">
          <button onClick={onClose} className={`absolute top-6 right-6 p-2 ${darkMode ? 'hover:bg-stone-800' : 'hover:bg-stone-100'} rounded-xl transition-colors`}>
            <X className={`w-5 h-5 ${theme.textLight}`} />
          </button>
          {children}
        </div>
      </div>
    </div>
  );
}

// ============================================
// ITEM FORM COMPONENT
// ============================================

function ItemForm({ item, setItem, darkMode, theme }) {
  return (
    <div className="space-y-5">
      <div>
        <label className={`block text-sm font-medium ${theme.textMuted} mb-2`}>Nom</label>
        <input
          type="text"
          value={item.name}
          onChange={(e) => setItem(prev => ({ ...prev, name: e.target.value }))}
          placeholder="Ex: Coton fleuri bleu"
          className={`w-full px-4 py-3.5 ${theme.input} border rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent`}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={`block text-sm font-medium ${theme.textMuted} mb-2`}>Catégorie</label>
          <select
            value={item.category}
            onChange={(e) => setItem(prev => ({ ...prev, category: e.target.value }))}
            className={`w-full px-4 py-3.5 ${theme.input} border rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-300 appearance-none`}
          >
            {CATEGORIES.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.icon} {cat.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={`block text-sm font-medium ${theme.textMuted} mb-2`}>Couleur</label>
          <select
            value={item.color}
            onChange={(e) => setItem(prev => ({ ...prev, color: e.target.value }))}
            className={`w-full px-4 py-3.5 ${theme.input} border rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-300 appearance-none`}
          >
            {COLORS.map(color => (
              <option key={color.id} value={color.id}>{color.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={`block text-sm font-medium ${theme.textMuted} mb-2`}>Quantité</label>
        <div className="flex gap-3">
          <input
            type="number"
            value={item.stockValue}
            onChange={(e) => setItem(prev => ({ ...prev, stockValue: e.target.value }))}
            placeholder="50"
            className={`flex-1 px-4 py-3.5 ${theme.input} border rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-300`}
          />
          <select
            value={item.stockUnit}
            onChange={(e) => setItem(prev => ({ ...prev, stockUnit: e.target.value }))}
            className={`px-4 py-3.5 ${theme.input} border rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-300 appearance-none`}
          >
            <option value="cm">cm</option>
            <option value="m">m</option>
            <option value="écheveau">écheveau(x)</option>
            <option value="pièces">pièce(s)</option>
          </select>
        </div>
      </div>

      <div>
        <label className={`block text-sm font-medium ${theme.textMuted} mb-2`}>Notes (optionnel)</label>
        <textarea
          value={item.notes}
          onChange={(e) => setItem(prev => ({ ...prev, notes: e.target.value }))}
          placeholder="Ex: Acheté chez Mondial Tissus..."
          rows={2}
          className={`w-full px-4 py-3.5 ${theme.input} border rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-300 resize-none`}
        />
      </div>
    </div>
  );
}

// ============================================
// ITEM CARD COMPONENT
// ============================================

function ItemCard({ item, onDelete, onEdit, onAdjust, darkMode, theme }) {
  const [showActions, setShowActions] = useState(false);
  const [adjustValue, setAdjustValue] = useState('');
  const category = CATEGORIES.find(c => c.id === item.category);
  const color = COLORS.find(c => c.id === item.color);

  const handleQuickAdjust = (isAdd) => {
    const val = parseFloat(adjustValue) || 0;
    if (val > 0) {
      onAdjust(item.id, isAdd ? val : -val);
      setAdjustValue('');
      setShowActions(false);
    }
  };

  return (
    <div className={`${theme.card} backdrop-blur-sm rounded-3xl p-4 border ${item.lowStock ? (darkMode ? 'border-amber-700/50' : 'border-amber-200') : theme.border} transition-all duration-300 hover:shadow-lg group`}>
      <div className="flex gap-4">
        {/* Color indicator */}
        <div className="flex-shrink-0 relative">
          {item.image ? (
            <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-2xl" />
          ) : (
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl shadow-inner"
              style={{ background: darkMode ? color?.hexDark : color?.hex }}
            >
              {category?.icon}
            </div>
          )}
          {item.lowStock && (
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-3 h-3 text-white" />
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex-grow min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <h3 className={`font-medium ${theme.text} truncate`}>{item.name}</h3>
              <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                <span className={`px-2.5 py-1 rounded-xl text-xs font-medium bg-gradient-to-r ${darkMode ? category?.gradientDark : category?.gradient} ${theme.textMuted}`}>
                  {category?.label}
                </span>
                {item.quantity && (
                  <span className={`text-xs ${item.lowStock ? (darkMode ? 'text-amber-400' : 'text-amber-500') + ' font-medium' : theme.textLight}`}>
                    {item.quantity}
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all">
              <button
                onClick={() => setShowActions(!showActions)}
                className={`p-2 ${darkMode ? 'hover:bg-stone-700' : 'hover:bg-stone-100'} rounded-xl transition-colors`}
                title="Ajuster la quantité"
              >
                <RotateCcw className={`w-4 h-4 ${theme.textLight}`} />
              </button>
              <button
                onClick={() => onEdit(item)}
                className={`p-2 ${darkMode ? 'hover:bg-stone-700' : 'hover:bg-stone-100'} rounded-xl transition-colors`}
                title="Modifier"
              >
                <Edit3 className={`w-4 h-4 ${theme.textLight}`} />
              </button>
            </div>
          </div>
          {item.notes && (
            <p className={`text-xs ${theme.textLight} mt-2 truncate`}>{item.notes}</p>
          )}
        </div>
      </div>

      {/* Quick adjust panel */}
      {showActions && (
        <div className={`mt-4 pt-4 border-t ${theme.border}`}>
          <p className={`text-xs ${theme.textMuted} mb-3`}>Ajuster la quantité :</p>
          <div className="flex gap-2">
            <input
              type="number"
              value={adjustValue}
              onChange={(e) => setAdjustValue(e.target.value)}
              placeholder="10"
              className={`flex-1 px-3 py-2 ${theme.input} border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-300`}
            />
            <button
              onClick={() => handleQuickAdjust(false)}
              className={`px-4 py-2 ${darkMode ? 'bg-rose-900/30 text-rose-400' : 'bg-rose-50 text-rose-500'} rounded-xl text-sm font-medium transition-colors hover:opacity-80`}
            >
              <Minus className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleQuickAdjust(true)}
              className={`px-4 py-2 ${darkMode ? 'bg-emerald-900/30 text-emerald-400' : 'bg-emerald-50 text-emerald-500'} rounded-xl text-sm font-medium transition-colors hover:opacity-80`}
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
