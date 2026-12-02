jQuery(document).ready(function () {
    jQuery('body').on('click', '.chbox', function (event) {
        if (jQuery(this).children('input[type="checkbox"]').is(':checked')) {
            jQuery(this).addClass("active");
        } else {
            jQuery(this).removeClass("active");
        }
    });
});
