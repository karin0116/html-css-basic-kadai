// 1. 文字色を変える
$('#change-color').on('click', function() {
  $('#target').css('color', 'red');
});

// 2. 文字内容を変える
$('#change-text').on('click', function() {
  $('#target').text('今日も頑張りましょう！');
});

// 3. フェードアウトで文字を消す
$('#fade-out').on('click', function() {
  $('#target').fadeOut();
});

// 4. フェードインで文字を表示する
$('#fade-in').on('click', function() {
  $('#target').fadeIn();
});