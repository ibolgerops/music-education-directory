let resourceForm = document.getElementById("resource-form");
let resourceGoal = document.getElementById("resource-goal");
let resourceResult = document.getElementById("resource-result");

let recommendations = {
    "instruments": {
        url: "support.html#instrument-assistance",
        label: "Explore instrument assistance"
    },
    "funding": {
        url: "support.html#music-program-funding",
        label: "Explore music program funding"
    },
    "donate-instruments": {
        url: "give.html#donate-instruments",
        label: "Explore instrument donation options"
    },
    "contribute-funds": {
        url: "give.html#contribute-funds",
        label: "Explore ways to contribute funds"
    }
};

resourceForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let recommendation = recommendations[resourceGoal.value];

    if (!recommendation) {
        return;
    }

    let message = document.createElement("p");
    message.textContent = "Your suggested starting point:";

    let link = document.createElement("a");
    link.href = recommendation.url;
    link.textContent = recommendation.label;

    resourceResult.replaceChildren(message, link);
});

resourceGoal.addEventListener("change", function() {
    resourceResult.replaceChildren();
});