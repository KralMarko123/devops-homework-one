> DevOps Homework One

Simple node app which connects to a Redis instance and automatically increments an integer everytime the app is visited.

## Setup:

- Have Docker available and installed
- Create a `.env` file at the base following the provided example file, with your own credentials
- From the root of the project, run `docker compose up --build`

## Images:

- Docker compose booting up the application
  - ![alt text](image.png)

- `docker images` output, showing less than 200MB for the application

![alt text](image-1.png)

- Screenshot of the application running

![alt text](image-2.png)

- Video of the counter persisting after `docker compose down`

![alt text](persistence.gif)
