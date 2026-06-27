function readPlansTemplate(data, keywords){
    var html = `
        <div class='page-container'>
            <div class='page-header'>
                <div>
                    <h1><i class='fa fa-tags'></i> Plans Management</h1>
                    <p style='color:#7f8c8d; margin:5px 0 0;'>Manage membership plans and pricing</p>
                </div>
                <div class='flex-row'>
                    <form id='search-plan-form' class='search-form'>
                        <input type='text' value='` + keywords + `' name='keywords' placeholder='Search plans...' />
                        <button type='submit'><i class='fa fa-search'></i></button>
                    </form>
                    <button type='button' class='btn btn-primary-custom create-plan-button'>
                        <i class='fa fa-plus'></i> Add Plan
                    </button>
                </div>
            </div>

            <div class='content-card' style='padding:0; overflow:hidden;'>
                <table class='table table-custom' style='margin:0;'>
                    <thead>
                        <tr>
                            <th><i class='fa fa-tag'></i> Plan Name</th>
                            <th><i class='fa fa-clock-o'></i> Duration (months)</th>
                            <th><i class='fa fa-money'></i> Price</th>
                            <th><i class='fa fa-info-circle'></i> Description</th>
                            <th class='text-align-center'><i class='fa fa-cog'></i> Action</th>
                        </tr>
                    </thead>
                    <tbody>`;

    $.each(data.records, function(key, val){
        html += `
            <tr>
                <td><strong>` + val.plan_name + `</strong></td>
                <td>` + val.duration_months + `</td>
                <td>₱` + val.price + `</td>
                <td>` + val.description + `</td>
                <td class='text-align-center'>
                    <button type='button' class='btn btn-primary-custom m-r-10px update-plan-button' data-id='` + val.id + `'>
                        <i class='fa fa-pencil'></i> Edit
                    </button>
                    <button type='button' class='btn btn-danger-custom delete-plan-button' data-id='` + val.id + `'>
                        <i class='fa fa-trash'></i> Delete
                    </button>
                </td>
            </tr>`;
    });

    html += `</tbody></table></div>`;

    if(data.paging){
        html += "<ul class='pagination-custom'>";
        if(data.paging.current_page > 1) html += "<li><a data-page-plan='" + (data.paging.current_page - 1) + "'><i class='fa fa-angle-left'></i></a></li>";
        for(var i = 1; i <= data.paging.total_pages; i++){
            var active = i === data.paging.current_page ? "class='active'" : "";
            html += "<li " + active + "><a data-page-plan='" + i + "'>" + i + "</a></li>";
        }
        if(data.paging.current_page < data.paging.total_pages) html += "<li><a data-page-plan='" + (data.paging.current_page + 1) + "'><i class='fa fa-angle-right'></i></a></li>";
        html += "</ul>";
    }

    html += "</div>";
    $("#app").html(html);
}