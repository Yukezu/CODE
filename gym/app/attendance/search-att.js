$(document).ready(function(){
    $(document).on('submit', '#search-att-form', function(){
        var keywords = $(this).find(":input[name='keywords']").val();
        $.getJSON(getUrl() + "attendance/search-rec-att.php?s=" + keywords, function(data){
            readAttTemplate(data, keywords);
            changePageTitle("Search: " + keywords);
        });
        return false;
    });
});