#!/bin/bash

# CloudPay Pro - Startup Script
# This script sets up and starts the complete CloudPay Pro system

set -e

echo "🚀 CloudPay Pro - Starting System Setup"
echo "========================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is installed
check_docker() {
    print_status "Checking Docker installation..."
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed. Please install Docker first."
        print_status "Visit: https://docs.docker.com/get-docker/"
        exit 1
    fi
    
    if ! command -v docker-compose &> /dev/null; then
        print_error "Docker Compose is not installed. Please install Docker Compose first."
        print_status "Visit: https://docs.docker.com/compose/install/"
        exit 1
    fi
    
    print_success "Docker and Docker Compose are installed"
}

# Check if Node.js is installed
check_nodejs() {
    print_status "Checking Node.js installation..."
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 18+ first."
        print_status "Visit: https://nodejs.org/"
        exit 1
    fi
    
    NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VERSION" -lt 18 ]; then
        print_error "Node.js version 18+ is required. Current version: $(node -v)"
        exit 1
    fi
    
    print_success "Node.js $(node -v) is installed"
}

# Create necessary directories
create_directories() {
    print_status "Creating necessary directories..."
    
    mkdir -p logs
    mkdir -p backups
    mkdir -p uploads
    mkdir -p client/build
    mkdir -p database/init
    mkdir -p nginx/ssl
    mkdir -p monitoring/grafana/dashboards
    mkdir -p monitoring/grafana/datasources
    
    print_success "Directories created"
}

# Copy environment file
setup_environment() {
    print_status "Setting up environment configuration..."
    
    if [ ! -f .env ]; then
        if [ -f env.example ]; then
            cp env.example .env
            print_warning "Environment file created from template. Please update .env with your configuration."
        else
            print_error "env.example file not found. Please create a .env file manually."
            exit 1
        fi
    else
        print_success "Environment file already exists"
    fi
}

# Install dependencies
install_dependencies() {
    print_status "Installing backend dependencies..."
    npm install
    
    print_status "Installing frontend dependencies..."
    cd client
    npm install
    cd ..
    
    print_success "Dependencies installed"
}

# Build Docker images
build_docker() {
    print_status "Building Docker images..."
    docker-compose build
    
    print_success "Docker images built"
}

# Start services
start_services() {
    print_status "Starting services..."
    docker-compose up -d
    
    print_success "Services started"
}

# Wait for services to be ready
wait_for_services() {
    print_status "Waiting for services to be ready..."
    
    # Wait for PostgreSQL
    print_status "Waiting for PostgreSQL..."
    until docker-compose exec -T postgres pg_isready -U cloudpay_user -d cloudpay_pro; do
        sleep 2
    done
    print_success "PostgreSQL is ready"
    
    # Wait for Redis
    print_status "Waiting for Redis..."
    until docker-compose exec -T redis redis-cli ping; do
        sleep 2
    done
    print_success "Redis is ready"
    
    # Wait for main application
    print_status "Waiting for main application..."
    until curl -f http://localhost:3000/health &> /dev/null; do
        sleep 5
    done
    print_success "Main application is ready"
}

# Run database migrations
run_migrations() {
    print_status "Running database migrations..."
    npm run migrate
    
    print_success "Database migrations completed"
}

# Seed database with initial data
seed_database() {
    print_status "Seeding database with initial data..."
    npm run seed
    
    print_success "Database seeded"
}

# Build frontend
build_frontend() {
    print_status "Building frontend..."
    cd client
    npm run build
    cd ..
    
    print_success "Frontend built"
}

# Show system status
show_status() {
    print_status "Checking system status..."
    
    echo ""
    echo "📊 System Status:"
    echo "================="
    
    # Check if containers are running
    if docker-compose ps | grep -q "Up"; then
        print_success "All containers are running"
    else
        print_error "Some containers are not running"
        docker-compose ps
    fi
    
    # Check application health
    if curl -f http://localhost:3000/health &> /dev/null; then
        print_success "Application is healthy"
    else
        print_error "Application health check failed"
    fi
    
    echo ""
    echo "🌐 Access URLs:"
    echo "==============="
    echo "Admin Panel:     http://localhost:3000"
    echo "API Docs:        http://localhost:3000/api/docs"
    echo "Grafana:         http://localhost:3002 (admin/admin)"
    echo "Prometheus:      http://localhost:9090"
    
    echo ""
    echo "📝 Next Steps:"
    echo "=============="
    echo "1. Open http://localhost:3000 in your browser"
    echo "2. Create your first super admin account"
    echo "3. Configure your company and licenses"
    echo "4. Start managing your payroll system!"
    
    echo ""
    echo "🔧 Useful Commands:"
    echo "==================="
    echo "View logs:        docker-compose logs -f"
    echo "Stop services:    docker-compose down"
    echo "Restart services: docker-compose restart"
    echo "Update system:    git pull && ./start.sh"
}

# Main execution
main() {
    echo "Starting CloudPay Pro setup..."
    echo ""
    
    # Check prerequisites
    check_docker
    check_nodejs
    
    # Setup
    create_directories
    setup_environment
    install_dependencies
    
    # Build and start
    build_docker
    start_services
    wait_for_services
    
    # Initialize database
    run_migrations
    seed_database
    
    # Build frontend
    build_frontend
    
    # Show final status
    show_status
    
    echo ""
    print_success "🎉 CloudPay Pro is ready to use!"
    echo ""
}

# Handle script arguments
case "${1:-}" in
    "stop")
        print_status "Stopping CloudPay Pro..."
        docker-compose down
        print_success "Services stopped"
        ;;
    "restart")
        print_status "Restarting CloudPay Pro..."
        docker-compose restart
        print_success "Services restarted"
        ;;
    "logs")
        print_status "Showing logs..."
        docker-compose logs -f
        ;;
    "update")
        print_status "Updating CloudPay Pro..."
        git pull
        ./start.sh
        ;;
    "clean")
        print_warning "This will remove all data and containers. Are you sure? (y/N)"
        read -r response
        if [[ "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
            print_status "Cleaning up..."
            docker-compose down -v
            docker system prune -f
            print_success "Cleanup completed"
        else
            print_status "Cleanup cancelled"
        fi
        ;;
    "help"|"-h"|"--help")
        echo "CloudPay Pro - Startup Script"
        echo ""
        echo "Usage: $0 [command]"
        echo ""
        echo "Commands:"
        echo "  (no args)  Start the complete system"
        echo "  stop       Stop all services"
        echo "  restart    Restart all services"
        echo "  logs       Show service logs"
        echo "  update     Update and restart the system"
        echo "  clean      Remove all data and containers"
        echo "  help       Show this help message"
        ;;
    *)
        main
        ;;
esac
