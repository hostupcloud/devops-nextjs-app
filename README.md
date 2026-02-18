# DevOps Demo - Next.js Application

A REST API demo application built with Next.js for DevOps student lab exercises. Each program builds on the previous one, covering the full DevOps lifecycle from version control to Kubernetes deployment.

---

## Lab Programs Covered

| # | Program | Branch | Key Tools |
|---|---------|--------|-----------|
| 1 | Version Control with Git & GitHub | `main` | Git, GitHub |
| 2 | Building a REST API with Next.js | `main` | Next.js, Bun, TypeScript |
| 3 | Building the Web UI & Connecting to REST API | `program3-web-ui` | React, Tailwind CSS |
| 4 | Deploying the Web Application in Docker | `main` | Docker, Dockerfile |
| 5 | Jenkins Setup & CI/CD Pipeline | `main` | Jenkins, Docker |
| 6 | Writing & Running Tests in CI/CD Pipeline | `add-playwright-e2e-tests` | Playwright, Jenkins |
| 7 | Working with Ansible, Terraform & Selenium | — | Ansible, Terraform |
| 8 | Monitoring & Logging with Prometheus & Grafana | `program4-monitoring-logging` | Prometheus, Grafana, prom-client |
| 9 | Deploying Applications to Kubernetes | — | Kubernetes, kubectl, Helm |

---

## Program 1: Version Control with Git & GitHub

### Step 1: Install Git

```bash
sudo apt install -y git

# Configure git
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### Step 2: Clone the Repository

```bash
git clone https://github.com/hostupcloud/devops-nextjs-app.git
cd devops-nextjs-app
```

### Step 3: Basic Git Operations

```bash
# Check status
git status

# Create a new branch
git checkout -b feature/my-feature

# Make changes, stage, and commit
git add .
git commit -m "Add my feature"

# Push to remote
git push origin feature/my-feature

# Switch back to main and pull latest
git checkout main
git pull origin main

# View commit history
git log --oneline --graph

# Merge a branch
git merge feature/my-feature
```

### Step 4: Working with Branches

```bash
# List all branches
git branch -a

# Delete a branch locally
git branch -d feature/my-feature

# Delete a branch remotely
git push origin --delete feature/my-feature

# View differences
git diff main..feature/my-feature
```

---

## Program 2: Building a REST API with Next.js

### Step 1: Install Bun & Setup Project

```bash
# Install Bun
curl -fsSL https://bun.sh/install | bash
source ~/.bashrc

# Clone and install dependencies
git clone https://github.com/hostupcloud/devops-nextjs-app.git
cd devops-nextjs-app
bun install
```

### Step 2: Run the Development Server

```bash
bun dev
# App runs at http://localhost:3000
```

### Step 3: Test the REST API Endpoints

```bash
# Health check
curl http://localhost:3000/api/health

# Get all users
curl http://localhost:3000/api/users

# Create a new user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Alice", "email": "alice@example.com", "role": "developer"}'

# Get user by ID
curl http://localhost:3000/api/users/1

# Update a user
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "Alice Updated", "role": "admin"}'

# Delete a user
curl -X DELETE http://localhost:3000/api/users/1

# Get all products
curl http://localhost:3000/api/products

# Create a new product
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name": "Monitor", "price": 299.99, "stock": 100}'

# Get product by ID
curl http://localhost:3000/api/products/1

# Update a product
curl -X PUT http://localhost:3000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "Monitor Pro", "price": 399.99}'

# Delete a product
curl -X DELETE http://localhost:3000/api/products/1
```

### Step 4: Build for Production

```bash
bun run build
bun start
```

---

## Program 3: Building the Web UI & Connecting to REST API

### Step 1: Switch to the UI Branch

```bash
git checkout program3-web-ui
bun install
```

### Step 2: Run and Explore the UI

```bash
bun dev
# Open http://localhost:3000 in your browser
# The UI shows a dashboard with Users and Products management
```

### Step 3: Explore API Documentation

```bash
# Swagger UI available at
curl http://localhost:3000/api-docs

# OpenAPI spec
curl http://localhost:3000/openapi.json
```

---

## Program 4: Deploying the Web Application in Docker

### Step 1: Install Docker

```bash
# Install Docker
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER
newgrp docker

# Verify installation
docker --version
docker run hello-world
```

### Step 2: Build the Docker Image

```bash
# Build the image
docker build -t devops-nextjs-app .

# List images
docker images
```

### Step 3: Run the Container

```bash
# Run in foreground
docker run -p 3000:3000 devops-nextjs-app

# Run in background (detached)
docker run -d --name devops-app -p 3000:3000 devops-nextjs-app

# Test the app
curl http://localhost:3000/api/health

# View logs
docker logs devops-app

# Stop and remove
docker stop devops-app
docker rm devops-app
```

### Step 4: Docker Management Commands

```bash
# List running containers
docker ps

# List all containers
docker ps -a

# Enter a running container
docker exec -it devops-app sh

# Remove the image
docker rmi devops-nextjs-app

# Prune unused resources
docker system prune -f
```

---

## Program 5: Jenkins Setup & CI/CD Pipeline

### Step 1: Run Jenkins in Docker

```bash
# Create a Docker network
docker network create jenkins

# Run Jenkins
docker run -d \
  --name jenkins \
  --network jenkins \
  -p 8080:8080 -p 50000:50000 \
  -v jenkins_home:/var/jenkins_home \
  -v /var/run/docker.sock:/var/run/docker.sock \
  jenkins/jenkins:lts

# Get the initial admin password
docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword
```

### Step 2: Configure Jenkins

```bash
# Open Jenkins at http://<VM_IP>:8080
# Paste the initial admin password
# Install suggested plugins
# Create an admin user

# Install Docker plugin inside Jenkins container
docker exec -it -u root jenkins bash -c "apt update && apt install -y docker.io"
```

### Step 3: Create a Pipeline Job

```bash
# In Jenkins UI:
# 1. New Item > Pipeline > name it "devops-nextjs-pipeline"
# 2. Pipeline > Pipeline script from SCM
# 3. SCM: Git
# 4. Repository URL: https://github.com/hostupcloud/devops-nextjs-app.git
# 5. Branch: */main
# 6. Script Path: Jenkinsfile
```

### Step 4: Create a Jenkinsfile

```bash
# Create Jenkinsfile in the project root
cat > Jenkinsfile << 'EOF'
pipeline {
    agent any

    stages {
        stage('Clone') {
            steps {
                git branch: 'main', url: 'https://github.com/hostupcloud/devops-nextjs-app.git'
            }
        }
        stage('Install') {
            steps {
                sh 'curl -fsSL https://bun.sh/install | bash'
                sh 'export PATH=$HOME/.bun/bin:$PATH && bun install'
            }
        }
        stage('Build') {
            steps {
                sh 'export PATH=$HOME/.bun/bin:$PATH && bun run build'
            }
        }
        stage('Docker Build') {
            steps {
                sh 'docker build -t devops-nextjs-app:latest .'
            }
        }
        stage('Deploy') {
            steps {
                sh 'docker stop devops-app || true'
                sh 'docker rm devops-app || true'
                sh 'docker run -d --name devops-app -p 3000:3000 devops-nextjs-app:latest'
            }
        }
    }
    post {
        always {
            echo 'Pipeline finished.'
        }
    }
}
EOF
```

### Step 5: Trigger and Monitor Builds

```bash
# Trigger a build via CLI
curl -X POST http://admin:API_TOKEN@localhost:8080/job/devops-nextjs-pipeline/build

# Check build status
curl http://admin:API_TOKEN@localhost:8080/job/devops-nextjs-pipeline/lastBuild/api/json
```

---

## Program 6: Writing & Running Tests in CI/CD Pipeline

### Step 1: Switch to Test Branch

```bash
git checkout add-playwright-e2e-tests
bun install
```

### Step 2: Install Playwright

```bash
# Install Playwright browsers
bunx playwright install --with-deps
```

### Step 3: Run E2E Tests Locally

```bash
# Start the dev server in background
bun dev &

# Run tests
bun run test:e2e

# Run tests with UI mode
bunx playwright test --ui

# Run a specific test file
bunx playwright test tests/e2e/app.spec.ts

# View test report
bunx playwright show-report
```

### Step 4: Add Tests to Jenkins Pipeline

```bash
# Update Jenkinsfile to include test stage
cat > Jenkinsfile << 'EOF'
pipeline {
    agent any

    stages {
        stage('Clone') {
            steps {
                git branch: 'add-playwright-e2e-tests', url: 'https://github.com/hostupcloud/devops-nextjs-app.git'
            }
        }
        stage('Install') {
            steps {
                sh 'export PATH=$HOME/.bun/bin:$PATH && bun install'
                sh 'bunx playwright install --with-deps'
            }
        }
        stage('Build') {
            steps {
                sh 'export PATH=$HOME/.bun/bin:$PATH && bun run build'
            }
        }
        stage('Test') {
            steps {
                sh 'export PATH=$HOME/.bun/bin:$PATH && bun start &'
                sh 'sleep 5'
                sh 'export PATH=$HOME/.bun/bin:$PATH && bun run test:e2e'
            }
        }
        stage('Docker Build & Deploy') {
            steps {
                sh 'docker build -t devops-nextjs-app:latest .'
                sh 'docker stop devops-app || true && docker rm devops-app || true'
                sh 'docker run -d --name devops-app -p 3000:3000 devops-nextjs-app:latest'
            }
        }
    }
}
EOF
```

---

## Program 7: Working with Ansible, Terraform & Selenium

### Step 1: Install Ansible

```bash
sudo apt update
sudo apt install -y ansible

# Verify
ansible --version
```

### Step 2: Create Ansible Inventory

```bash
mkdir -p ansible
cat > ansible/inventory.ini << 'EOF'
[webservers]
192.168.1.110 ansible_user=devops ansible_ssh_pass=devops123

[all:vars]
ansible_python_interpreter=/usr/bin/python3
EOF
```

### Step 3: Create Ansible Playbook to Deploy the App

```bash
cat > ansible/deploy.yml << 'EOF'
---
- name: Deploy Next.js App
  hosts: webservers
  become: yes
  tasks:
    - name: Install Docker
      apt:
        name: docker.io
        state: present
        update_cache: yes

    - name: Start Docker service
      service:
        name: docker
        state: started
        enabled: yes

    - name: Pull and run the app container
      docker_container:
        name: devops-app
        image: devops-nextjs-app:latest
        state: started
        restart_policy: always
        ports:
          - "3000:3000"
EOF
```

### Step 4: Run the Playbook

```bash
# Test connectivity
ansible all -i ansible/inventory.ini -m ping

# Run the playbook
ansible-playbook -i ansible/inventory.ini ansible/deploy.yml
```

### Step 5: Install Terraform

```bash
wget -O- https://apt.releases.hashicorp.com/gpg | sudo gpg --dearmor -o /usr/share/keyrings/hashicorp-archive-keyring.gpg
echo "deb [signed-by=/usr/share/keyrings/hashicorp-archive-keyring.gpg] https://apt.releases.hashicorp.com $(lsb_release -cs) main" | sudo tee /etc/apt/sources.list.d/hashicorp.list
sudo apt update && sudo apt install -y terraform

terraform --version
```

### Step 6: Create Terraform Config for Proxmox VM

```bash
mkdir -p terraform
cat > terraform/main.tf << 'EOF'
terraform {
  required_providers {
    proxmox = {
      source  = "telmate/proxmox"
      version = ">=2.9.0"
    }
  }
}

provider "proxmox" {
  pm_api_url      = "https://192.168.1.101:8006/api2/json"
  pm_user         = "root@pam"
  pm_password     = "your-password"
  pm_tls_insecure = true
}

resource "proxmox_vm_qemu" "devops_vm" {
  name        = "devops-app-vm"
  target_node = "pve-node1"
  clone       = "ubuntu-template"
  cores       = 2
  memory      = 2048

  disk {
    size    = "20G"
    type    = "scsi"
    storage = "local-lvm"
  }

  network {
    model  = "virtio"
    bridge = "vmbr0"
  }

  ipconfig0 = "ip=dhcp"
}
EOF
```

### Step 7: Apply Terraform

```bash
cd terraform
terraform init
terraform plan
terraform apply -auto-approve

# Destroy when done
terraform destroy -auto-approve
```

---

## Program 8: Monitoring & Logging with Prometheus & Grafana

### Step 1: Switch to Monitoring Branch

```bash
git checkout program4-monitoring-logging
bun install
```

### Step 2: Verify Metrics Endpoint Locally

```bash
bun dev &

# Check metrics endpoint
curl http://localhost:3000/api/metrics

# Make some API requests to generate metrics
curl http://localhost:3000/api/users
curl http://localhost:3000/api/products
curl http://localhost:3000/api/health

# Check metrics again - you'll see counters increment
curl http://localhost:3000/api/metrics
```

### Step 3: Start the Full Monitoring Stack

```bash
# Start all services (app + Prometheus + Grafana)
docker compose up --build -d

# Check all containers are running
docker compose ps

# View logs
docker compose logs -f
```

### Step 4: Access the Services

```bash
# App
curl http://localhost:3000/api/health

# Prometheus - verify targets are up
curl http://localhost:9090/api/v1/targets
# Open http://localhost:9090 in browser

# Grafana - login with admin/admin
# Open http://localhost:3001 in browser
# Dashboard "Next.js App Dashboard" is auto-provisioned
```

### Step 5: Generate Traffic and Observe Metrics

```bash
# Generate load to see metrics in dashboards
for i in $(seq 1 50); do
  curl -s http://localhost:3000/api/users > /dev/null
  curl -s http://localhost:3000/api/products > /dev/null
  curl -s http://localhost:3000/api/health > /dev/null
done

# Create and delete some resources
curl -s -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Test User", "email": "test@test.com"}' > /dev/null

curl -s -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name": "Test Product", "price": 9.99, "stock": 10}' > /dev/null
```

### Step 6: Query Metrics in Prometheus

```bash
# Total request count
curl 'http://localhost:9090/api/v1/query?query=http_requests_total'

# Request rate per second
curl 'http://localhost:9090/api/v1/query?query=rate(http_requests_total[1m])'

# P99 latency
curl 'http://localhost:9090/api/v1/query?query=histogram_quantile(0.99,rate(http_request_duration_seconds_bucket[1m]))'

# Active users gauge
curl 'http://localhost:9090/api/v1/query?query=app_active_users_total'

# Memory usage
curl 'http://localhost:9090/api/v1/query?query=process_resident_memory_bytes'
```

### Step 7: Stop the Stack

```bash
docker compose down
```

### Metrics Available

| Metric | Type | Description |
|--------|------|-------------|
| `http_requests_total` | Counter | Total HTTP requests (method, route, status_code) |
| `http_request_duration_seconds` | Histogram | Request duration (method, route, status_code) |
| `app_active_users_total` | Gauge | Current number of users |
| `app_active_products_total` | Gauge | Current number of products |
| `process_resident_memory_bytes` | Gauge | Node.js memory usage (RSS) |
| `nodejs_eventloop_lag_seconds` | Gauge | Event loop lag |

---

## Program 9: Deploying Applications to Kubernetes

### Step 1: Install kubectl and Minikube

```bash
# Install kubectl
curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl
kubectl version --client

# Install Minikube
curl -LO https://storage.googleapis.com/minikube/releases/latest/minikube-linux-amd64
sudo install minikube-linux-amd64 /usr/local/bin/minikube

# Start Minikube
minikube start --driver=docker
minikube status
```

### Step 2: Create Kubernetes Manifests

```bash
mkdir -p k8s

# Namespace
cat > k8s/namespace.yaml << 'EOF'
apiVersion: v1
kind: Namespace
metadata:
  name: devops-app
EOF

# Deployment
cat > k8s/deployment.yaml << 'EOF'
apiVersion: apps/v1
kind: Deployment
metadata:
  name: devops-nextjs-app
  namespace: devops-app
  labels:
    app: devops-nextjs-app
spec:
  replicas: 2
  selector:
    matchLabels:
      app: devops-nextjs-app
  template:
    metadata:
      labels:
        app: devops-nextjs-app
    spec:
      containers:
        - name: app
          image: devops-nextjs-app:latest
          imagePullPolicy: Never
          ports:
            - containerPort: 3000
          livenessProbe:
            httpGet:
              path: /api/health
              port: 3000
            initialDelaySeconds: 10
            periodSeconds: 30
          readinessProbe:
            httpGet:
              path: /api/health
              port: 3000
            initialDelaySeconds: 5
            periodSeconds: 10
          resources:
            requests:
              memory: "128Mi"
              cpu: "100m"
            limits:
              memory: "512Mi"
              cpu: "500m"
EOF

# Service
cat > k8s/service.yaml << 'EOF'
apiVersion: v1
kind: Service
metadata:
  name: devops-nextjs-service
  namespace: devops-app
spec:
  type: NodePort
  selector:
    app: devops-nextjs-app
  ports:
    - port: 3000
      targetPort: 3000
      nodePort: 30000
EOF
```

### Step 3: Build Image in Minikube and Deploy

```bash
# Use Minikube's Docker daemon
eval $(minikube docker-env)

# Build the image inside Minikube
docker build -t devops-nextjs-app:latest .

# Apply manifests
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
```

### Step 4: Verify Deployment

```bash
# Check pods
kubectl get pods -n devops-app

# Check service
kubectl get svc -n devops-app

# Check deployment
kubectl get deployment -n devops-app

# View pod logs
kubectl logs -n devops-app -l app=devops-nextjs-app

# Describe a pod for debugging
kubectl describe pod -n devops-app -l app=devops-nextjs-app

# Access the app
minikube service devops-nextjs-service -n devops-app --url
# or
curl http://$(minikube ip):30000/api/health
```

### Step 5: Scaling and Management

```bash
# Scale up replicas
kubectl scale deployment devops-nextjs-app -n devops-app --replicas=3

# Watch pods
kubectl get pods -n devops-app -w

# Rolling update (after rebuilding image)
kubectl rollout restart deployment devops-nextjs-app -n devops-app

# Check rollout status
kubectl rollout status deployment devops-nextjs-app -n devops-app

# View resource usage
kubectl top pods -n devops-app
kubectl top nodes
```

### Step 6: Clean Up

```bash
# Delete all resources
kubectl delete -f k8s/

# Stop Minikube
minikube stop

# Delete Minikube cluster
minikube delete
```

---

## Project Structure

```
demo-ct/
├── data/                                   # JSON data files (local storage)
│   ├── users.json
│   └── products.json
├── grafana/                                # Grafana provisioning
│   └── provisioning/
│       ├── dashboards/
│       │   ├── app.json                    # Pre-built dashboard
│       │   └── dashboard.yaml
│       └── datasources/
│           └── ds.yaml                     # Prometheus datasource
├── public/
│   └── openapi.json                        # OpenAPI 3.0 specification
├── src/
│   ├── instrumentation.ts                  # Server startup hook for metrics
│   ├── lib/
│   │   ├── metrics.ts                      # Prometheus metrics singleton
│   │   └── withMetrics.ts                  # Route handler metrics wrapper
│   └── app/
│       ├── api/
│       │   ├── health/route.ts
│       │   ├── metrics/route.ts            # Prometheus scrape endpoint
│       │   ├── users/route.ts
│       │   ├── users/[id]/route.ts
│       │   ├── products/route.ts
│       │   └── products/[id]/route.ts
│       ├── api-docs/                       # Swagger UI page
│       ├── layout.tsx
│       └── page.tsx
├── docker-compose.yml                      # App + Prometheus + Grafana
├── prometheus.yml                          # Prometheus scrape config
├── Dockerfile
├── package.json
└── README.md
```

## Tech Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **API Docs**: OpenAPI 3.0 + Swagger UI
- **Data Storage**: Local JSON files
- **Monitoring**: Prometheus + Grafana + prom-client
- **Testing**: Playwright (E2E)
- **Containerization**: Docker + Docker Compose

## Available Scripts

```bash
bun dev          # Start development server
bun run build    # Build for production
bun start        # Start production server
bun run lint     # Run ESLint
bun run test:e2e # Run Playwright E2E tests
```

## License

This project is for educational purposes.
