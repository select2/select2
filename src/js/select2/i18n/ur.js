define(function () {
  // Urdu
  return {
    errorLoading: function () {
      return 'نتائج لوڈ نہیں ہو سکے۔';
    },
    inputTooLong: function (args) {
      var overChars = args.input.length - args.maximum;

      return (
        'براہ کرم ' +
        overChars +
        (overChars == 1 ? ' حرف' : ' حروف') +
        ' حذف کریں'
      );
    },
    inputTooShort: function (args) {
      var remainingChars = args.minimum - args.input.length;

      return (
        'براہ کرم کم از کم ' +
        remainingChars +
        (remainingChars == 1 ? ' حرف' : ' حروف') +
        ' مزید لکھیں'
      );
    },
    loadingMore: function () {
      return 'مزید نتائج لوڈ ہو رہے ہیں…';
    },
    maximumSelected: function (args) {
      return (
        'آپ صرف ' +
        args.maximum +
        (args.maximum == 1 ? ' چیز' : ' چیزیں') +
        ' منتخب کر سکتے ہیں'
      );
    },
    noResults: function () {
      return 'کوئی نتیجہ نہیں ملا';
    },
    searching: function () {
      return 'تلاش جاری ہے…';
    },
    removeAllItems: function () {
      return 'سب ہٹائیں';
    },
    removeItem: function () {
      return 'ہٹائیں';
    },
    search: function () {
      return 'تلاش کریں';
    }
  };
});
