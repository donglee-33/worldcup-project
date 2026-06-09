const express = require('express');
const router = express.Router();
const Match = require('../models/Post');
const adminLayout = '../views/layouts/admin';

router.get('/', async (req, res) => {
  try {
    const locals = { title: '월드컵 경기 결과 관리 서비스' };
    const data = await Match.find().sort({ matchDate: -1 });
    res.render('admin/allpost', { locals, data, layout: adminLayout });
  } catch (error) {
    console.log(error);
    res.status(500).send('경기 목록을 불러오지 못했습니다.');
  }
});

router.get('/add', (req, res) => {
  const locals = { title: '새 경기 결과 등록' };
  res.render('admin/addPost', { locals, layout: adminLayout });
});

router.post('/add', async (req, res) => {
  try {
    await Match.create({
      homeTeam: req.body.homeTeam,
      awayTeam: req.body.awayTeam,
      homeScore: Number(req.body.homeScore),
      awayScore: Number(req.body.awayScore),
      groupName: req.body.groupName,
      stadium: req.body.stadium,
      memo: req.body.memo,
      matchDate: req.body.matchDate || Date.now()
    });
    res.redirect('/');
  } catch (error) {
    console.log(error);
    res.status(500).send('경기 결과 등록에 실패했습니다.');
  }
});

router.get('/edit/:id', async (req, res) => {
  try {
    const locals = { title: '경기 결과 수정' };
    const data = await Match.findById(req.params.id);
    if (!data) return res.status(404).send('경기 결과를 찾을 수 없습니다.');
    res.render('admin/editPost', { locals, data, layout: adminLayout });
  } catch (error) {
    console.log(error);
    res.status(500).send('수정 페이지를 불러오지 못했습니다.');
  }
});

router.put('/edit/:id', async (req, res) => {
  try {
    await Match.findByIdAndUpdate(req.params.id, {
      homeTeam: req.body.homeTeam,
      awayTeam: req.body.awayTeam,
      homeScore: Number(req.body.homeScore),
      awayScore: Number(req.body.awayScore),
      groupName: req.body.groupName,
      stadium: req.body.stadium,
      memo: req.body.memo,
      matchDate: req.body.matchDate || Date.now()
    }, { runValidators: true });
    res.redirect('/');
  } catch (error) {
    console.log(error);
    res.status(500).send('경기 결과 수정에 실패했습니다.');
  }
});

router.delete('/delete/:id', async (req, res) => {
  try {
    await Match.deleteOne({ _id: req.params.id });
    res.redirect('/');
  } catch (error) {
    console.log(error);
    res.status(500).send('경기 결과 삭제에 실패했습니다.');
  }
});

module.exports = router;
