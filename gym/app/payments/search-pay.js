$(document).ready(function(){
    $(document).on('submit', '#search-pay-form', function(){
        var keywords = $(this).find(":input[name='keywords']").val();
        $.getJSON(getUrl() + "payments/search-rec-pay.php?s=" + keywords, function(data){
            readPaysTemplate(data, keywords);
            changePageTitle("Search: " + keywords);
        });
        return false;
    });
});