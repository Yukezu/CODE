$(document).ready(function(){
    $(document).on('submit', '#search-plan-form', function(){
        var keywords = $(this).find(":input[name='keywords']").val();
        $.getJSON(getUrl() + "plans/search-rec-plan.php?s=" + keywords, function(data){
            readPlansTemplate(data, keywords);
            changePageTitle("Search: " + keywords);
        });
        return false;
    });
});