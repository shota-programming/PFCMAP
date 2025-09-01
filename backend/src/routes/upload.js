const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const router = express.Router();

// アップロードディレクトリの作成
const uploadDir = path.join(__dirname, '../../uploads/menu-images');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer設定
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    // ファイル名をユニークにする（タイムスタンプ + オリジナル名）
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, 'menu-' + uniqueSuffix + ext);
  }
});

// ファイルフィルター
const fileFilter = (req, file, cb) => {
  // 画像ファイルのみ許可
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('画像ファイルのみアップロード可能です'), false);
  }
};

// Multerインスタンス作成
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB制限
  }
});

// 画像アップロードエンドポイント
router.post('/menu-image', upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: '画像ファイルが選択されていません'
      });
    }

    // アップロードされたファイルの情報を返す
    const fileInfo = {
      filename: req.file.filename,
      originalname: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
      url: `/api/upload/images/${req.file.filename}`
    };

    res.json({
      success: true,
      data: fileInfo,
      message: '画像が正常にアップロードされました'
    });
  } catch (error) {
    console.error('画像アップロードエラー:', error);
    res.status(500).json({
      success: false,
      error: '画像のアップロードに失敗しました'
    });
  }
});

// 画像表示エンドポイント
router.get('/images/:filename', (req, res) => {
  try {
    const filename = req.params.filename;
    const filePath = path.join(uploadDir, filename);
    
    // ファイルの存在確認
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        error: '画像が見つかりません'
      });
    }

    // 画像ファイルを送信
    res.sendFile(filePath);
  } catch (error) {
    console.error('画像表示エラー:', error);
    res.status(500).json({
      success: false,
      error: '画像の表示に失敗しました'
    });
  }
});

// 画像削除エンドポイント
router.delete('/images/:filename', (req, res) => {
  try {
    const filename = req.params.filename;
    const filePath = path.join(uploadDir, filename);
    
    // ファイルの存在確認
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        error: '画像が見つかりません'
      });
    }

    // ファイルを削除
    fs.unlinkSync(filePath);

    res.json({
      success: true,
      message: '画像が正常に削除されました'
    });
  } catch (error) {
    console.error('画像削除エラー:', error);
    res.status(500).json({
      success: false,
      error: '画像の削除に失敗しました'
    });
  }
});

// エラーハンドリング
router.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        error: 'ファイルサイズが大きすぎます（5MB以下にしてください）'
      });
    }
  }
  
  console.error('アップロードエラー:', error);
  res.status(500).json({
    success: false,
    error: 'アップロード処理中にエラーが発生しました'
  });
});

module.exports = router;
