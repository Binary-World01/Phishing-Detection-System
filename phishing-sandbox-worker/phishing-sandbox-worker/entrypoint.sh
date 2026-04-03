#!/bin/bash
set -e

echo "[Docker] Initializing Phishing Sandbox Worker container..."

# We run as `pwuser` at this point. 
# In a highly restricted environment, iptables dropping of internal subnets
# would ideally be done on the host Docker daemon's DOCKER-USER chain, 
# or via Kubernetes NetworkPolicies.
# Because the container drops CAP_NET_ADMIN to maintain least privilege,
# we cannot run iptables inside the container natively without escalating privileges.
# This entrypoint focuses on ensuring the Node environment is healthy and booting the script.

echo "[Docker] System capabilities restricted (cap_drop: ALL applied via compose)."
echo "[Docker] Running Node.js application as user: $(whoami)"

# Start the BullMQ worker
exec node worker.js
