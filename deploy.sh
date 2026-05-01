#!/bin/bash
# 🚀 Portfolio Deployment Script
# Quick setup for Git, GitHub, and deployment platforms

set -e  # Exit on error

echo "╔════════════════════════════════════════════════════════╗"
echo "║     🚀 PORTFOLIO DEPLOYMENT SETUP SCRIPT               ║"
echo "╚════════════════════════════════════════════════════════╝"
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📝 Step 1: Initializing Git Repository..."
    git init
    git add .
    git commit -m "Initial portfolio commit"
    echo "✅ Git repository initialized!"
    echo ""
fi

echo "📋 DEPLOYMENT STEPS:"
echo ""
echo "1️⃣  GITHUB SETUP:"
echo "   • Go to https://github.com/new"
echo "   • Create repo named 'my-portfolio'"
echo "   • Copy the commands and run them:"
echo "   $ git remote add origin https://github.com/YOUR_USERNAME/my-portfolio.git"
echo "   $ git branch -M main"
echo "   $ git push -u origin main"
echo ""

echo "2️⃣  FRONTEND DEPLOYMENT (Vercel):"
echo "   • Go to https://vercel.com"
echo "   • Sign up with GitHub"
echo "   • Import your repository"
echo "   • Deploy!"
echo ""

echo "3️⃣  BACKEND DEPLOYMENT (Railway):"
echo "   • Go to https://railway.app"
echo "   • Create new project"
echo "   • Select your repository"
echo "   • Set root directory to /backend"
echo "   • Add environment variables:"
echo "     - PORT=5000"
echo "     - NODE_ENV=production"
echo "   • Deploy!"
echo ""

echo "4️⃣  UPDATE FRONTEND API URL:"
echo "   • Edit script.js"
echo "   • Update API_BASE_URL with Railway URL"
echo "   • Commit and push"
echo ""

echo "5️⃣  TEST DEPLOYMENT:"
echo "   • Visit your Vercel URL"
echo "   • Test contact form"
echo "   • Check backend logs"
echo ""

echo "📚 For detailed instructions, see DEPLOYMENT.md"
echo ""
echo "✅ Ready to deploy! Good luck! 🚀"
