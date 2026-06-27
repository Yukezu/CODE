$(document).ready(function(){
    $(document).on('click', '.read-member-button', function(){
        loadModuleGroup('members', function(){
            showMembersFirstPage();
        });
    });
    $(document).on('click', '[data-page-member]', function(){
        var url = $(this).attr('data-page-member') || $(this).find('a').attr('data-page-member');
        if(url) showMembers(url);
    });
});

function showMembersFirstPage(){
    var url = getUrl() + "members/read-paging-mem.php";
    showMembers(url);
}

function showMembers(url){
    $.getJSON(url, function(data){
        readMembersTemplate(data, "");
        changePageTitle("Members");
    });
}