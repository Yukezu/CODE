$(document).ready(function(){
    $(document).on('click', '.read-pay-button', function(){
        loadModuleGroup('payments', function(){
            showPayFirstPage();
        });
    });
    $(document).on('click', '[data-page-pay]', function(){
        var url = $(this).attr('data-page-pay') || $(this).find('a').attr('data-page-pay');
        if(url) showPay(url);
    });
});

function showPayFirstPage(){
    var url = getUrl() + "payments/read-paging-pay.php";
    showPay(url);
}

function showPay(url){
    $.getJSON(url, function(data){
        readPaysTemplate(data, "");
        changePageTitle("Payments");
    });
}