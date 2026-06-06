#!/bin/bash
while true; do
  cd /home/z/my-project
  NODE_OPTIONS="--max-old-space-size=4096" node node_modules/.bin/next dev -p 3000
  echo "Server died, restarting in 3 seconds..."
  sleep 3
done
