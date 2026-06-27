$(document).ready(function(){
    $(document).on('click', '.logout-button', function(){
        bootbox.confirm({
            title: "<i class='fa fa-sign-out' style='color:#e74c3c;'></i> Log Out",
            message: "<h4>Are you sure you want to log-out?</h4>",
            buttons: {
                confirm: { label: '<i class="fa fa-check"></i> Yes, Log-Out', className: 'btn-danger' },
                cancel:  { label: '<i class="fa fa-times"></i> Cancel',  className: 'btn-default' }
            },
            callback: function (result) {
                if(result == true){
                    window.location.href = "index.html";
                }
            }
        });
    });
});