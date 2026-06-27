$(document).ready(function(){
    $(document).on('submit', '#search-member-form', function(){
        var keywords = $(this).find(":input[name='keywords']").val();
        $.getJSON(getUrl() + "members/search-rec-mem.php?s=" + keywords, function(data){
            readMembersTemplate(data, keywords);
            changePageTitle("Search: " + keywords);
        });
        return false;
    });
});