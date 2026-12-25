define(function () {
  // Azerbaijani
  return {
    errorLoading: function () {
      return 'Nəticələri yükləmək mümkün olmadı';
    },
    inputTooLong: function (args) {
      var overChars = args.input.length - args.maximum;

      return overChars + ' simvol silin';
    },
    inputTooShort: function (args) {
      var remainingChars = args.minimum - args.input.length;

      return remainingChars + ' simvol daxil edin';
    },
    loadingMore: function () {
      return 'Daha çox nəticə yüklənir…';
    },
    maximumSelected: function (args) {
      return 'Sadəcə ' + args.maximum + ' element seçə bilərsiniz';
    },
    noResults: function () {
      return 'Nəticə tapılmadı';
    },
    searching: function () {
      return 'Axtarılır…';
    },
    removeAllItems: function () {
      return 'Bütün elementləri sil';
    },
    removeItem: function () {
      return 'Elementi sil';
    },
    search: function () {
      return 'Axtar';
    }
  };
});
