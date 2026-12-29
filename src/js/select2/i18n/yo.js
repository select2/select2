define(function () {
  // Yorùbá
  return {
    errorLoading: function () {
      return 'A kò lè gbé àwọn àbájáde jáde.';
    },
    inputTooLong: function (args) {
      var overChars = args.input.length - args.maximum;

      return 'Ẹ jọ̀wọ́, ẹ pa àmì ' + overChars + ' rẹ́.';
    },
    inputTooShort: function (args) {
      var remainingChars = args.minimum - args.input.length;

      return 'Ẹ jọ̀wọ́, ẹ tẹ ó kéré tán àmì ' + remainingChars + '.';
    },
    loadingMore: function () {
      return 'À ń gbé àwọn àbájáde míì jáde…';
    },
    maximumSelected: function (args) {
      return 'Ẹ lè yan ohun ' + args.maximum + ' péré.';
    },
    noResults: function () {
      return 'A kò rí àbájáde kankan.';
    },
    searching: function () {
      return 'À ń wá…';
    },
    removeAllItems: function () {
      return 'Yọ gbogbo ohun tí a yàn kúrò';
    },
    removeItem: function () {
      return 'Yọ ohun tí a yàn kúrò';
    },
    search: function () {
      return 'Ṣàwárí';
    }
  };
});
