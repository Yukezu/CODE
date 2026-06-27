$(document).ready(function(){
    $(document).on('click', '.read-att-button', function(){
        loadModuleGroup('attendance', function(){
            showAttFirstPage();
        });
    });
    $(document).on('click', '[data-page-att]', function(){
        var url = $(this).attr('data-page-att') || $(this).find('a').attr('data-page-att');
        if(url) showAtt(url);
    });
});

function showAttFirstPage(){
    var url = getUrl() + "attendance/read-paging-att.php";
    showAtt(url);
}

function showAtt(url){
    $.getJSON(url, function(data){
        readAttTemplate(data, "");
        changePageTitle("Attendance");
    });
}