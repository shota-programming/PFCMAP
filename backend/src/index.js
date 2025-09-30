const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
require('dotenv').config();

// 一時的にデータベース関連をコメントアウト
// const { testConnection, syncDatabase } = require('./models');
// const { authenticateToken } = require('./middleware/auth');

// ルートのインポート
const restaurantsRouter = require('./routes/restaurants');
const menusRouter = require('./routes/menus');
const favoritesRouter = require('./routes/favorites');
const adminRouter = require('./routes/admin');
const uploadRouter = require('./routes/upload');
const authRouter = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 3001;

// ミドルウェア
app.use(helmet());
// CORS設定
app.use(cors({
  origin: [
    'http://localhost:3000',  // アドミンパネル
    'http://localhost:9000',  // モバイルアプリ（Web）
    'http://localhost:9001',  // モバイルアプリ（Web）ポート9001
    'http://localhost:19006', // Expo Web（デフォルト）
    'http://localhost:8080',  // その他のポート
    'http://localhost:5000'   // その他のポート
  ],
  credentials: true
}));
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 静的ファイル配信（アップロードされた画像用）
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// 基本ルート
app.get('/', (req, res) => {
  res.json({ 
    message: 'PFCマップAPI サーバー稼働中',
    version: '1.0.0',
    endpoints: {
      restaurants: '/api/restaurants',
      menus: '/api/menus',
      favorites: '/api/favorites',
      admin: '/api/admin',
      upload: '/api/upload'
    }
  });
});

// ヘルスチェック
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    database: 'temporarily disabled'
  });
});

// APIルート
app.use('/api/restaurants', restaurantsRouter);
app.use('/api/menus', menusRouter);
app.use('/api/favorites', favoritesRouter);
app.use('/api/upload', uploadRouter);
app.use('/api/auth', authRouter);

// 管理者用ルート（一時的に認証を無効化）
app.use('/api/admin', adminRouter);

// エラーハンドリング
app.use((err, req, res, next) => {
  console.error('エラー:', err.stack);
  res.status(500).json({ 
    success: false,
    error: 'サーバーエラーが発生しました',
    message: process.env.NODE_ENV === 'development' ? err.message : '内部サーバーエラー'
  });
});

// 404ハンドリング
app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false,
    error: 'エンドポイントが見つかりません',
    path: req.originalUrl
  });
});

// サーバー起動
const startServer = async () => {
  try {
    // 一時的にデータベース接続を無効化
    // await testConnection();
    // await syncDatabase();
    
    // サーバー起動
    app.listen(PORT, () => {
      console.log(`🚀 PFCマップAPI サーバーがポート ${PORT} で起動しました`);
      console.log(`📱 モバイルアプリ用エンドポイント: http://localhost:${PORT}`);
      console.log(`🖥️  アドミン画面用エンドポイント: http://localhost:${PORT}`);
      console.log(`🔗 API ドキュメント: http://localhost:${PORT}/`);
      console.log(`💚 ヘルスチェック: http://localhost:${PORT}/health`);
      console.log(`📸 画像アップロード: http://localhost:${PORT}/api/upload`);
      console.log(`⚠️  データベース接続は一時的に無効化されています`);
    });
  } catch (error) {
    console.error('❌ サーバー起動に失敗しました:', error);
    process.exit(1);
  }
};

startServer();
