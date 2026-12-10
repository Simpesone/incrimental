let gold = 0;
let goldPerSecond = 0;
console.log(gold);
let minionHealth = 10;
let damagePerClick = 1;
let minionReward = 19;
let minionCreepScore = 0;
let damageUpgradeCost = 25;
let helpers = 0;
let helperCost = 100;
let helperDamage = 1;
function attackMinion(damage = damagePerClick) {
    minionHealth -= damage;
    console.log(`Minion health: ${minionHealth}`);
    if (minionHealth <= 0) {
        gold += minionReward;
        minionCreepScore++;
        minionHealth = 10;
        console.log(`Minion killed! your cs is now ${minionCreepScore}!`);
        console.log(`You earned: ${minionReward} gold`);
        console.log(`total gold: ${gold}`);
    }
}
function buyDamageUpgrade() {
    if (gold >= damageUpgradeCost) {
        gold -= damageUpgradeCost;
        damagePerClick++;
        console.log(`Uppgrade aquired, your damage is now: ${damagePerClick}`);
        console.log(`you now have ${gold} gold`);
        damageUpgradeCost = Math.floor(damageUpgradeCost * 1.3);
    }
    else {
        console.log(`Not enough gold. you need ${damageUpgradeCost} gold to buy this item`);
    }
}
function buyHelper() {
    if (gold >= helperCost) {
        gold -= helperCost;
        helpers++;
        console.log(`You now have ${helpers} helpers`);
        helperCost = Math.floor(helperCost * 1.7);
    }
    else {
        console.log(`${helperCost} gold is needed to buy lane assistans`);
    }
}
console.log(`Next weapon costs: ${damageUpgradeCost}`);
console.log(`Helper cost: ${helperCost}`);
//code to repeat 
setInterval(() => {
    if (helpers > 0) {
        attackMinion(helperDamage * helpers);
        updateDisplay();
    }
}, 10000);
//gold hp attack
const goldDisplay = document.getElementById("gold");
const healthDisplay = document.getElementById("minion-health");
const attackButton = document.getElementById("attack-button");
//helpers
const helpersDisplay = document.getElementById("helpers");
const helperCostDisplay = document.getElementById("helper-cost");
const helperButton = document.getElementById("helper-button");
//upgrade
const damageUpgradeDisplay = document.getElementById("damagePerClick");
const damageUpgradeCostDisplay = document.getElementById("damageUpgrade-Cost");
const damageUpgradeButton = document.getElementById("buyDamageUpgrade-button");
if (!goldDisplay ||
    !healthDisplay ||
    !attackButton ||
    !helpersDisplay ||
    !helperCostDisplay ||
    !helperButton ||
    !damageUpgradeCostDisplay ||
    !damageUpgradeDisplay ||
    !damageUpgradeButton) {
    throw new Error("A game element is missing");
}
const goldElement = goldDisplay;
const healthElement = healthDisplay;
const helpersElement = helpersDisplay;
const helperCostElement = helperCostDisplay;
const helperButtonElement = helperButton;
const damageupgradeElement = damageUpgradeDisplay;
const damageUpgradeCostElement = damageUpgradeCostDisplay;
const damageUpgradeButtonElement = damageUpgradeButton;
function updateDisplay() {
    goldElement.textContent = String(gold);
    healthElement.textContent = String(minionHealth);
    helpersElement.textContent = String(helpers);
    helperCostElement.textContent = String(helperCost);
    damageUpgradeCostElement.textContent = String(damageUpgradeCost);
    damageupgradeElement.textContent = String(damagePerClick);
}
attackButton.addEventListener("click", () => {
    attackMinion();
    updateDisplay();
});
helperButtonElement.addEventListener("click", () => {
    buyHelper();
    updateDisplay();
});
damageUpgradeButtonElement.addEventListener("click", () => {
    buyDamageUpgrade();
    updateDisplay();
});
updateDisplay();
export {};
//# sourceMappingURL=main.js.map