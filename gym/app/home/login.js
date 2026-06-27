$(document).ready(function(){
    showLogForm();

    $(document).on('submit', '#log-userform', function(){
        var form_data = JSON.stringify($(this).serializeObject());

        $.ajax({
            url: getUrl() + "login.php",
            type: "POST",
            contentType: 'application/json',
            data: form_data,
            success: function(result){
                window.location.href = "home.html";
            },
            error: function(xhr, resp, text){
                console.log(xhr, resp, text);
                bootbox.alert({
                    title: "<i class='fa fa-exclamation-triangle'></i> Login Failed",
                    message: "Invalid User Name or Password. Please try again."
                });
            }
        });
        return false;
    });
});

function showLogForm(){
    var login_html = `
        <div class='login-page'>
            <div class='login-container'>
                <div class='login-icon'>
                    <i class='fa fa-heartbeat'></i>
                </div>
                <h2>Welcome Back!</h2>
                <p class='subtitle'>Sign in to Gym Management System</p>

                <form id='log-userform' action='#' method='post' border='0'>
                    <div class='formgroup'>
                        <label style='color:#2c3e50; font-weight:600;'>User Name</label>
                        <input type='text' name='user_name' id='user_name'
                               class='form-control'
                               placeholder='Enter your username'
                               required autofocus>
                    </div>

                    <div class='formgroup'>
                        <label style='color:#2c3e50; font-weight:600;'>Password</label>
                        <input type='password' name='password' id='password'
                               class='form-control'
                               placeholder='Enter your password'
                               required>
                    </div>

                    <button class='btn btn-login' type='submit'>
                        <i class='fa fa-sign-in'></i> Sign In
                    </button>

                    <div style='text-align:center; margin-top:20px; color:#7f8c8d; font-size:12px;'>
                        <i class='fa fa-lock'></i> Secure Admin Access Only
                    </div>
                </form>
            </div>
        </div>`;
    $("#app").html(login_html);
}