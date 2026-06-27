$(document).ready(function(){
    $(document).on('click', '.read-one-plan-button', function(){
        var id = $(this).attr('data-id');
        $.getJSON(getUrl() + "plans/read-one-plan.php?id=" + id, function(data){
            var html = `
                <div class='page-container'>
                    <div class='page-header'>
                        <div>
                            <h1><i class='fa fa-tag'></i> Plan Details</h1>
                            <p style='color:#7f8c8d; margin:5px 0 0;'>Complete plan information</p>
                        </div>
                        <button type='button' class='btn btn-primary-custom read-plan-button'>
                            <i class='fa fa-arrow-left'></i> Back to List
                        </button>
                    </div>

                    <div class='detail-card'>
                        <div class='detail-row'>
                            <div class='detail-label'><i class='fa fa-tag'></i> Plan Name</div>
                            <div class='detail-value'>` + data.plan_name + `</div>
                        </div>
                        <div class='detail-row'>
                            <div class='detail-label'><i class='fa fa-clock-o'></i> Duration</div>
                            <div class='detail-value'>` + data.duration_months + ` months</div>
                        </div>
                        <div class='detail-row'>
                            <div class='detail-label'><i class='fa fa-money'></i> Price</div>
                            <div class='detail-value'>₱` + data.price + `</div>
                        </div>
                        <div class='detail-row'>
                            <div class='detail-label'><i class='fa fa-info-circle'></i> Description</div>
                            <div class='detail-value'>` + data.description + `</div>
                        </div>
                    </div>
                </div>`;
            $("#app").html(html);
            changePageTitle("Plan Details");
        });
    });
});