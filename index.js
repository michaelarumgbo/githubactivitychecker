#!/usr/bin/env node

const username = process.argv[2];
if (!username) {
  throw new Error("Enter a username");
}

const response = await fetch(`https://api.github.com/users/${username}/events`);

if (response.status == 200) {
  const events = await response.json();
  const mappedEvents = events.map((event) => {
    return { type: event.type, repo: event.repo.name };
  });
  for (const event of mappedEvents) {
    console.log(`Made ${event.type} in ${event.repo} repo`);
  }
} else {
  if (response.status === 404) {
    console.log("Enter a valid username");
  } else {
    console.log(await response.json());
    console.log(response.status);
  }
}
