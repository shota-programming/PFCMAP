const express = require('express');
const router = express.Router();
// 一時的にモデルを無効化
// const { Menu, Restaurant } = require('../models');

// 全メニュー取得（検索・フィルタリング対応）
router.get('/', async (req, res) => {
  try {
    const { 
      search, 
      category, 
      minProtein, 
      maxProtein, 
      minFat, 
      maxFat, 
      minCarb, 
      maxCarb, 
      minPrice, 
      maxPrice 
    } = req.query;

    // ダミーメニューデータ
    const menus = [
      {
        id: '1',
        restaurantId: '1',
        name: 'アボカドサラダ',
        description: '新鮮なアボカドとベビーリーフのサラダ',
        price: 680,
        protein: 8.5,
        fat: 15.2,
        carbohydrate: 12.8,
        calories: 245,
        imageUrl: null,
        isAvailable: true,
        category: 'サラダ',
        allergens: ['なし'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '2',
        restaurantId: '1',
        name: 'キヌアボウル',
        description: 'キヌアと野菜のヘルシーボウル',
        price: 980,
        protein: 18.3,
        fat: 8.7,
        carbohydrate: 45.2,
        calories: 320,
        imageUrl: null,
        isAvailable: true,
        category: 'メインディッシュ',
        allergens: ['なし'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '3',
        restaurantId: '2',
        name: '鶏胸肉のグリル',
        description: '高タンパク質・低脂質の鶏胸肉',
        price: 780,
        protein: 45.2,
        fat: 3.8,
        carbohydrate: 2.1,
        calories: 225,
        imageUrl: null,
        isAvailable: true,
        category: 'メインディッシュ',
        allergens: ['なし'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '4',
        restaurantId: '2',
        name: 'プロテインシェイク',
        description: 'バナナとプロテインパウダーを使用したシェイク',
        price: 580,
        protein: 32.5,
        fat: 2.1,
        carbohydrate: 28.7,
        calories: 265,
        imageUrl: null,
        isAvailable: true,
        category: 'ドリンク',
        allergens: ['乳製品'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];

    // フィルタリング処理
    let filteredMenus = menus;

    // 検索フィルター
    if (search) {
      filteredMenus = filteredMenus.filter(menu => 
        menu.name.toLowerCase().includes(search.toLowerCase()) ||
        menu.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    // カテゴリフィルター
    if (category) {
      filteredMenus = filteredMenus.filter(menu => menu.category === category);
    }

    // PFCフィルター
    if (minProtein) {
      filteredMenus = filteredMenus.filter(menu => menu.protein >= parseFloat(minProtein));
    }
    if (maxProtein) {
      filteredMenus = filteredMenus.filter(menu => menu.protein <= parseFloat(maxProtein));
    }
    if (minFat) {
      filteredMenus = filteredMenus.filter(menu => menu.fat >= parseFloat(minFat));
    }
    if (maxFat) {
      filteredMenus = filteredMenus.filter(menu => menu.fat <= parseFloat(maxFat));
    }
    if (minCarb) {
      filteredMenus = filteredMenus.filter(menu => menu.carbohydrate >= parseFloat(minCarb));
    }
    if (maxCarb) {
      filteredMenus = filteredMenus.filter(menu => menu.carbohydrate <= parseFloat(maxCarb));
    }

    // 価格フィルター
    if (minPrice) {
      filteredMenus = filteredMenus.filter(menu => menu.price >= parseFloat(minPrice));
    }
    if (maxPrice) {
      filteredMenus = filteredMenus.filter(menu => menu.price <= parseFloat(maxPrice));
    }

    res.json({
      success: true,
      data: filteredMenus,
      count: filteredMenus.length
    });

  } catch (error) {
    console.error('メニュー取得エラー:', error);
    res.status(500).json({
      success: false,
      error: 'メニュー情報の取得に失敗しました'
    });
  }
});

// 特定メニューの詳細取得（PFCバランス計算含む）
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // ダミーメニューデータ
    const menu = {
      id: '1',
      restaurantId: '1',
      name: 'アボカドサラダ',
      description: '新鮮なアボカドとベビーリーフのサラダ',
      price: 680,
      protein: 8.5,
      fat: 15.2,
      carbohydrate: 12.8,
      calories: 245,
      imageUrl: null,
      isAvailable: true,
      category: 'サラダ',
      allergens: ['なし'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // PFCバランス計算
    const totalMacros = menu.protein + menu.fat + menu.carbohydrate;
    const pfcBalance = {
      protein: {
        grams: menu.protein,
        percentage: totalMacros > 0 ? Math.round((menu.protein / totalMacros) * 100) : 0
      },
      fat: {
        grams: menu.fat,
        percentage: totalMacros > 0 ? Math.round((menu.fat / totalMacros) * 100) : 0
      },
      carbohydrate: {
        grams: menu.carbohydrate,
        percentage: totalMacros > 0 ? Math.round((menu.carbohydrate / totalMacros) * 100) : 0
      }
    };

    res.json({
      success: true,
      data: {
        ...menu,
        pfcBalance
      }
    });

  } catch (error) {
    console.error('メニュー詳細取得エラー:', error);
    res.status(500).json({
      success: false,
      error: 'メニュー詳細の取得に失敗しました'
    });
  }
});

// レストラン別メニュー取得
router.get('/restaurant/:restaurantId', async (req, res) => {
  try {
    const { restaurantId } = req.params;

    // ダミーメニューデータ
    const menus = [
      {
        id: '1',
        restaurantId: '1',
        name: 'アボカドサラダ',
        description: '新鮮なアボカドとベビーリーフのサラダ',
        price: 680,
        protein: 8.5,
        fat: 15.2,
        carbohydrate: 12.8,
        calories: 245,
        imageUrl: null,
        isAvailable: true,
        category: 'サラダ',
        allergens: ['なし']
      },
      {
        id: '2',
        restaurantId: '1',
        name: 'キヌアボウル',
        description: 'キヌアと野菜のヘルシーボウル',
        price: 980,
        protein: 18.3,
        fat: 8.7,
        carbohydrate: 45.2,
        calories: 320,
        imageUrl: null,
        isAvailable: true,
        category: 'メインディッシュ',
        allergens: ['なし']
      }
    ];

    res.json({
      success: true,
      data: menus,
      count: menus.length
    });

  } catch (error) {
    console.error('レストランメニュー取得エラー:', error);
    res.status(500).json({
      success: false,
      error: 'レストランメニューの取得に失敗しました'
    });
  }
});

module.exports = router;
