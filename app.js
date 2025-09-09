// Job Search Application
const search = require('./search');
const apply = require('./apply');
const credentialInput = search.createInterface({
    input: process.stdin,
    output: process.stdout;
});
credentialInput.question('Please enter your name: ', (name) => {
    console.log(`Hello ${name}, welcome to the Job Search Application!`);
    console.log('Here are the available jobs:');
    search.availableJobs.forEach((job, index) => {
        console.log(`${index + 1}) ${job}`);
    });

    credentialInput.question('Please select a job by entering the corresponding number: ', (choice) => {
        const jobIndex = parseInt(choice) - 1;
        if (jobIndex >= 0 && jobIndex < search.availableJobs.length) {
            search.searchForJob(jobIndex + 1);
            apply.applyForJob();
        } else {
            console.log('Invalid choice. Please restart the application and select a valid job.');
        }
        credentialInput.close();
    });
}
);

