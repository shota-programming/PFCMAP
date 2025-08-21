const bcrypt = require('bcryptjs');
const { Admin, Restaurant, Menu, User, Favorite } = require('../models');
const { sequelize } = require('./database');

// サンプルデータの作成
const createSampleData = async () => {
  try {
    console.log('📊 サンプルデータの作成を開始します...');

    // 管理者アカウントの作成
    const adminPassword = await bcrypt.hash('admin123', 10);
    const admin = await Admin.create({
      username: 'admin',
      email: 'admin@pfcmap.com',
      passwordHash: adminPassword,
      displayName: 'システム管理者',
      role: 'super_admin',
      department: 'IT部門'
    });
    console.log('✅ 管理者アカウントを作成しました:', admin.username);

    // サンプルレストランの作成
    const restaurants = await Restaurant.bulkCreate([
      {
        name: 'ヘルシーカフェ グリーン',
        description: 'オーガニック食材を使用したヘルシーな料理を提供するカフェ',
        address: '東京都渋谷区渋谷1-1-1',
        latitude: 35.658034,
        longitude: 139.701636,
        category: 'カフェ',
        phone: '03-1234-5678',
        website: 'https://example.com',
        openingHours: {
          monday: { open: '08:00', close: '20:00' },
          tuesday: { open: '08:00', close: '20:00' },
          wednesday: { open: '08:00', close: '20:00' },
          thursday: { open: '08:00', close: '20:00' },
          friday: { open: '08:00', close: '20:00' },
          saturday: { open: '09:00', close: '18:00' },
          sunday: { open: '09:00', close: '18:00' }
        },
        createdBy: admin.id
      },
      {
        name: 'プロテイン食堂 マッスル',
        description: '筋トレ愛好者向けの高タンパク質メニューを提供する食堂',
        address: '東京都新宿区新宿2-2-2',
        latitude: 35.690921,
        longitude: 139.700258,
        category: '食堂',
        phone: '03-2345-6789',
        openingHours: {
          monday: { open: '11:00', close: '22:00' },
          tuesday: { open: '11:00', close: '22:00' },
          wednesday: { open: '11:00', close: '22:00' },
          thursday: { open: '11:00', close: '22:00' },
          friday: { open: '11:00', close: '22:00' },
          saturday: { open: '11:00', close: '21:00' },
          sunday: { open: '11:00', close: '21:00' }
        },
        createdBy: admin.id
      }
    ]);
    console.log('✅ サンプルレストランを作成しました:', restaurants.length + '件');

    // サンプルメニューの作成
    const menus = await Menu.bulkCreate([
      {
        restaurantId: restaurants[0].id,
        name: 'アボカドサラダ',
        description: '新鮮なアボカドとベビーリーフのサラダ',
        price: 680,
        protein: 8.5,
        fat: 15.2,
        carbohydrate: 12.8,
        calories: 245,
        category: 'サラダ',
        allergens: ['なし'],
        createdBy: admin.id
      },
      {
        restaurantId: restaurants[0].id,
        name: 'キヌアボウル',
        description: 'キヌアと野菜のヘルシーボウル',
        price: 980,
        protein: 18.3,
        fat: 8.7,
        carbohydrate: 45.2,
        calories: 320,
        category: 'メインディッシュ',
        allergens: ['なし'],
        createdBy: admin.id
      },
      {
        restaurantId: restaurants[1].id,
        name: '鶏胸肉のグリル',
        description: '高タンパク質・低脂質の鶏胸肉',
        price: 780,
        protein: 45.2,
        fat: 3.8,
        carbohydrate: 2.1,
        calories: 225,
        category: 'メインディッシュ',
        allergens: ['なし'],
        createdBy: admin.id
      },
      {
        restaurantId: restaurants[1].id,
        name: 'プロテインシェイク',
        description: 'バナナとプロテインパウダーを使用したシェイク',
        price: 580,
        protein: 32.5,
        fat: 2.1,
        carbohydrate: 28.7,
        calories: 265,
        category: 'ドリンク',
        allergens: ['乳製品'],
        createdBy: admin.id
      }
    ]);
    console.log('✅ サンプルメニューを作成しました:', menus.length + '件');

    console.log('🎉 サンプルデータの作成が完了しました！');
    console.log('📱 モバイルアプリでレストランとメニューを確認できます');
    console.log('🖥️  管理者ログイン: admin / admin123');

  } catch (error) {
    console.error('❌ サンプルデータの作成に失敗しました:', error);
    throw error;
  }
};

// データベース初期化の実行
const initDatabase = async () => {
  try {
    console.log('🚀 データベースの初期化を開始します...');
    
    // データベース接続テスト
    await sequelize.authenticate();
    console.log('✅ データベース接続が成功しました');
    
    // テーブルの作成
    await sequelize.sync({ force: true });
    console.log('✅ データベーステーブルを作成しました');
    
    // サンプルデータの作成
    await createSampleData();
    
    console.log('🎉 データベースの初期化が完了しました！');
    process.exit(0);
    
  } catch (error) {
    console.error('❌ データベース初期化に失敗しました:', error);
    process.exit(1);
  }
};

// スクリプトが直接実行された場合のみ実行
if (require.main === module) {
  initDatabase();
}

module.exports = { initDatabase, createSampleData };
