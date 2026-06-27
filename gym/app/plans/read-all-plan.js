$(document).ready(function(){
    $(document).on('click', '.read-plan-button', function(){
        loadModuleGroup('plans', function(){
            showPlansFirstPage();
        });
    });
    $(document).on('click', '[data-page-plan]', function(){
        var url = $(this).attr('data-page-plan') || $(this).find('a').attr('data-page-plan');
        if(url) showPlans(url);
    });
});

function showPlansFirstPage(){
    var url = getUrl() + "plans/read-paging-plan.php";
    showPlans(url);
}

function showPlans(url){
    $.getJSON(url, function(data){
        readPlansTemplate(data, "");
        changePageTitle("Plans");
    });
}