// Lec 21 - jQuery DOM Interactions

// wait for page to fully load
$(document).ready(function() {

    // 1: Change text
    $("#change-text-btn").on("click", function() {
        $("#demo-text").text("Text has been changed using jQuery!");
        $("#demo-text").css("color", "green");
    });

    // 2: Toggle show/hide with slide effect
    $("#toggle-btn").on("click", function() {
        $("#toggle-box").slideToggle();
    });

    // 3: Fade effect
    $("#fade-btn").on("click", function() {
        $("#fade-box").fadeToggle(500);
    });

    // 4: Toggle CSS class
    $("#highlight-btn").on("click", function() {
        $("#highlight-text").toggleClass("highlight");
    });

    // 5: Add items to list
    $("#jquery-add-btn").on("click", function() {
        let item = $("#jquery-input").val();

        if (item === "") {
            alert("Please enter an item!");
            return;
        }

        // append new li to the list
        $("#jquery-list").append("<li>" + item + "</li>");

        // clear input
        $("#jquery-input").val("");
    });

});
