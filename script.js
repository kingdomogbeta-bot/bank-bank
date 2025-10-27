const BANK_NAME = "Opay";

const customerAccounts = [
    {
        accountId: 8021345678,
        accountHolder: "Kingdom",
        balance: 50000.00,
        type: "Savings"
    },
    {
        accountId: 8021345679,
        accountHolder: "Brian",
        balance: 1000.00,
        type: "Checking"
    }
];

function findAccount(accountId) {
    return customerAccounts.find(account => account.accountId === accountId);
}

function checkBalance(accountId) {
    const account = findAccount(accountId);
    if (account) {
        console.log(`Balance for ${account.accountHolder}: $${account.balance.toFixed(2)}`);
        return account.balance;
    }
    console.log("Account not found");
    return null;
}

function deposit(accountId, amount) {
    const account = findAccount(accountId);
    if (account && amount > 0) {
        account.balance += amount;
        console.log(`${BANK_NAME} - Deposit successful. New balance: $${account.balance.toFixed(2)}`);
        return true;
    }
    console.log("Invalid deposit");
    return false;
}

function withdraw(accountId, amount) {
    const account = findAccount(accountId);
    if (account && amount > 0) {
        const FEE_RATE = 0.01;
        const fee = amount * FEE_RATE;
        const totalWithdraw = amount + fee;

        if (account.balance >= totalWithdraw) {
            account.balance -= totalWithdraw;
            console.log(`Withdrawal successful. Fee: $${fee.toFixed(2)}. New balance: $${account.balance.toFixed(2)}`);
            return true;
        }
        console.log("Insufficient funds");
        return false;
    }
    console.log("Invalid withdrawal");
    return false;
}
console.log("Initial Balances:");
checkBalance(8021345678);
checkBalance(8021345679);

console.log("\nMaking a deposit:");
deposit(8021345678, 200);

console.log("\nMaking a successful withdrawal:");
withdraw(8021345678, 300);

console.log("\nAttempting withdrawal with insufficient funds:");
withdraw(8021345679, 5000);

console.log("\nFinal Balances:");
checkBalance(8021345678);
checkBalance(8021345679);


