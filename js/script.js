const ingredientForm = document.getElementById("ingredientForm");
const ingredientInput = document.getElementById("ingredientInput");

const ordersList = document.getElementById("ordersList");
const completeOrderForm = document.getElementById("completeOrderForm");
const orderNumberInput = document.getElementById("orderNumberInput");

const messageText = document.getElementById("messageText");
const orderStatusMessage = document.getElementById("orderStatusMessage");

const featuredMealName = document.getElementById("featuredMealName");
const featuredMealCopy = document.getElementById("featuredMealCopy");
const saveOrderButton = document.getElementById("saveOrderButton");

// save meal as order ONLY when user wants to keep it
let currentRecommendedMeal = null;

// recommendation msg, show on page not alert()
function showMessage(message) {
  messageText.textContent = message;
}

// order completion msg on page
function showOrderMessage(message) {
  orderStatusMessage.textContent = message;
}

// update recommendation msg : main ingredient btn
function updateFeaturedRecommendation(mealName) {
  featuredMealName.textContent = mealName;
  featuredMealCopy.textContent =
    "Period! You may now save this meal to your Mira Food Board and return to it later.";
}

// reset recommendation msg: save order btn
function resetFeaturedRecommendation() {
  featuredMealName.textContent =
    "The chef's favourite selection will appear here";
  featuredMealCopy.textContent =
    "Once you enter a main ingredient, a recommendation will be prepared. When you're ready, you can save it as an open order for your Mira Food Board.";
}

// format input for API
function formatIngredient(input) {
  return input.toLowerCase().trim().replaceAll(" ", "_");
}

// orders from sessionStorage
function getOrders() {
  const storedOrders = sessionStorage.getItem("orders");
  // if no stored orders, return empty []
  if (storedOrders === null) {
    return [];
  }
  // retrieve storedOrders
  return JSON.parse(storedOrders);
}

// save [] to sessionStorage
function saveOrders(orders) {
  const jsonOrders = JSON.stringify(orders);
  sessionStorage.setItem("orders", jsonOrders);
}

// each order has a unique number
function getNextOrderNumber() {
  let lastOrderNumber = sessionStorage.getItem("lastOrderNumber");

  if (lastOrderNumber === null) {
    lastOrderNumber = 0;
  }
  // last order number stored separately
  const nextOrderNumber = Number(lastOrderNumber) + 1;
  sessionStorage.setItem("lastOrderNumber", String(nextOrderNumber));
  return nextOrderNumber;
}

// new order object from api
function createOrder(mealName) {
  const orders = getOrders();
  // new order object
  const newOrder = {
    orderNumber: getNextOrderNumber(),
    description: mealName,
    completed: false,
  };

  orders.push(newOrder);
  saveOrders(orders);

  return newOrder;
}

// render and display incomplete orders
function renderOrders() {
  const orders = getOrders();
  // filter() for only incomplete orders be displayed
  const incompleteOrders = orders.filter((order) => {
    return order.completed === false;
  });

  // clear current displayed id="ordersList"
  ordersList.innerHTML = "";

  // DOM no incomplete msg
  if (incompleteOrders.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "emptyText";
    emptyMessage.textContent = "You currently don't have any saved orders.";
    ordersList.appendChild(emptyMessage);
    return;
  }

  // DOM incomplete orders
  incompleteOrders.forEach(function (order) {
    const orderItem = document.createElement("article");
    orderItem.className = "orderItem";

    const orderNumber = document.createElement("p");
    orderNumber.className = "orderNumber";
    orderNumber.textContent = `Order ${order.orderNumber}`;

    const orderDescription = document.createElement("p");
    orderDescription.textContent = order.description;

    // add to page
    orderItem.appendChild(orderNumber);
    orderItem.appendChild(orderDescription);
    ordersList.appendChild(orderItem);
  });
}

// mark complete order
function completeOrder(orderNumber) {
  const orders = getOrders();
  // find() first matching object
  const matchingOrder = orders.find(function (order) {
    return order.orderNumber === orderNumber;
  });

  // entered order number does not exist msg
  if (!matchingOrder) {
    showOrderMessage("There is no order for that number please try again.");
    return;
  }
  // existing order
  matchingOrder.completed = true;
  // status committed to sessionStorage
  saveOrders(orders);
  // re-render update for DOM
  renderOrders();
  showOrderMessage(`Yay! Order ${orderNumber} has been marked as complete!`);
}

// request api meal “filter by main ingredient”
async function fetchMeal(formattedIngredient) {
  const url = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${formattedIngredient}`;
  // pause until promise is resolve
  const response = await fetch(url);
  const data = await response.json();
  // TheMealDB returns property "meals"
  if (data.meals === null) {
    showMessage(
      "Unfortunately, we found no meals on our menu that satisfied that craving. Try a different ingredient.",
    );
    return null;
  }
  // how would recursion happen here???

  // random meal
  const randomIndex = Math.floor(Math.random() * data.meals.length);
  const selectedMeal = data.meals[randomIndex];
  // return order description
  return selectedMeal.strMeal;
}

// ingredient form submission listener
ingredientForm.addEventListener("submit", async function (event) {
  event.preventDefault();
  const rawIngredient = ingredientInput.value.trim();

  // empty input
  if (rawIngredient === "") {
    showMessage("Please enter an ingredient.");
    return;
  }

  const formattedIngredient = formatIngredient(rawIngredient);
  showMessage("one moment please...");

  try {
    const mealName = await fetchMeal(formattedIngredient);

    if (mealName === null) {
      currentRecommendedMeal = null;
      resetFeaturedRecommendation();
      return;
    }

    currentRecommendedMeal = mealName;
    updateFeaturedRecommendation(mealName);
    showMessage(
      "Your chef's favourite recommendation is ready. You may now save it as an order.",
    );

    // clear input field after
    ingredientInput.value = "";
  } catch (error) {
    currentRecommendedMeal = null;
    resetFeaturedRecommendation();
    showMessage(
      "Something went wrong while contacting the API. Please try again.",
    );
    console.error(error);
  }
});

// save-order button
saveOrderButton.addEventListener("click", function () {
  if (currentRecommendedMeal === null) {
    return;
  }

  createOrder(currentRecommendedMeal);
  renderOrders();

  currentRecommendedMeal = null;
  resetFeaturedRecommendation();
  showMessage("Your selection has been saved");
});

// complete form submission
completeOrderForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const enteredOrderNumber = Number(orderNumberInput.value);

  // not completing an order
  if (enteredOrderNumber === 0) {
    showOrderMessage("No order was completed.");
    orderNumberInput.value = "";
    return;
  }

  completeOrder(enteredOrderNumber);
  orderNumberInput.value = "";
});

// save incomplete sessionStorage orders on page load
renderOrders();
