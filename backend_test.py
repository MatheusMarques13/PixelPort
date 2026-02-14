#!/usr/bin/env python3
"""
Backend API Testing Suite for Pixel_Craft Portfolio
Tests all API endpoints for functionality and data integrity
"""

import requests
import json
import sys
from datetime import datetime

# Backend URL from environment config
BACKEND_URL = "https://pixelgallery-8.preview.emergentagent.com"
API_BASE = f"{BACKEND_URL}/api"

def test_health_check():
    """Test GET /api/ - health check endpoint"""
    print("🔍 Testing GET /api/ (health check)...")
    try:
        response = requests.get(f"{API_BASE}/")
        print(f"   Status: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"   Response: {data}")
            if "message" in data and "Pixel_Craft" in data["message"]:
                print("   ✅ Health check passed")
                return True
            else:
                print(f"   ❌ Unexpected response format: {data}")
                return False
        else:
            print(f"   ❌ Health check failed with status {response.status_code}")
            print(f"   Response: {response.text}")
            return False
    except Exception as e:
        print(f"   ❌ Health check error: {e}")
        return False

def test_get_profile():
    """Test GET /api/profile - should return profile with name PIXEL_CRAFT"""
    print("\n🔍 Testing GET /api/profile...")
    try:
        response = requests.get(f"{API_BASE}/profile")
        print(f"   Status: {response.status_code}")
        
        if response.status_code == 200:
            profile = response.json()
            print(f"   Profile name: {profile.get('name', 'Missing')}")
            
            # Verify required fields
            required_fields = ['name', 'email', 'stats', 'socialLinks']
            missing_fields = []
            for field in required_fields:
                if field not in profile:
                    missing_fields.append(field)
            
            if missing_fields:
                print(f"   ❌ Missing fields: {missing_fields}")
                return False
            
            # Verify profile name
            if profile['name'] == "PIXEL_CRAFT":
                print("   ✅ Profile endpoint working correctly")
                print(f"   Email: {profile.get('email', 'N/A')}")
                print(f"   Stats: {profile.get('stats', {})}")
                return True
            else:
                print(f"   ❌ Expected name 'PIXEL_CRAFT', got '{profile.get('name')}'")
                return False
        else:
            print(f"   ❌ Profile request failed with status {response.status_code}")
            print(f"   Response: {response.text}")
            return False
    except Exception as e:
        print(f"   ❌ Profile request error: {e}")
        return False

def test_get_projects():
    """Test GET /api/projects - should return 8 projects"""
    print("\n🔍 Testing GET /api/projects...")
    try:
        response = requests.get(f"{API_BASE}/projects")
        print(f"   Status: {response.status_code}")
        
        if response.status_code == 200:
            projects = response.json()
            print(f"   Projects count: {len(projects)}")
            
            if len(projects) == 8:
                # Verify project structure
                first_project = projects[0] if projects else {}
                required_fields = ['title', 'description', 'categories', 'bgColor', 'image']
                missing_fields = []
                for field in required_fields:
                    if field not in first_project:
                        missing_fields.append(field)
                
                if missing_fields:
                    print(f"   ❌ First project missing fields: {missing_fields}")
                    return False
                
                print("   ✅ Projects endpoint working correctly")
                print(f"   Sample project: {first_project.get('title', 'N/A')}")
                return True
            else:
                print(f"   ❌ Expected 8 projects, got {len(projects)}")
                return False
        else:
            print(f"   ❌ Projects request failed with status {response.status_code}")
            print(f"   Response: {response.text}")
            return False
    except Exception as e:
        print(f"   ❌ Projects request error: {e}")
        return False

def test_get_skills():
    """Test GET /api/skills - should return 12 skills"""
    print("\n🔍 Testing GET /api/skills...")
    try:
        response = requests.get(f"{API_BASE}/skills")
        print(f"   Status: {response.status_code}")
        
        if response.status_code == 200:
            skills = response.json()
            print(f"   Skills count: {len(skills)}")
            
            if len(skills) == 12:
                # Verify skill structure
                first_skill = skills[0] if skills else {}
                required_fields = ['name', 'level', 'category']
                missing_fields = []
                for field in required_fields:
                    if field not in first_skill:
                        missing_fields.append(field)
                
                if missing_fields:
                    print(f"   ❌ First skill missing fields: {missing_fields}")
                    return False
                
                print("   ✅ Skills endpoint working correctly")
                print(f"   Sample skill: {first_skill.get('name', 'N/A')} (Level: {first_skill.get('level', 0)})")
                return True
            else:
                print(f"   ❌ Expected 12 skills, got {len(skills)}")
                return False
        else:
            print(f"   ❌ Skills request failed with status {response.status_code}")
            print(f"   Response: {response.text}")
            return False
    except Exception as e:
        print(f"   ❌ Skills request error: {e}")
        return False

def test_get_testimonials():
    """Test GET /api/testimonials - should return 3 testimonials"""
    print("\n🔍 Testing GET /api/testimonials...")
    try:
        response = requests.get(f"{API_BASE}/testimonials")
        print(f"   Status: {response.status_code}")
        
        if response.status_code == 200:
            testimonials = response.json()
            print(f"   Testimonials count: {len(testimonials)}")
            
            if len(testimonials) == 3:
                # Verify testimonial structure
                first_testimonial = testimonials[0] if testimonials else {}
                required_fields = ['name', 'role', 'text', 'avatar']
                missing_fields = []
                for field in required_fields:
                    if field not in first_testimonial:
                        missing_fields.append(field)
                
                if missing_fields:
                    print(f"   ❌ First testimonial missing fields: {missing_fields}")
                    return False
                
                print("   ✅ Testimonials endpoint working correctly")
                print(f"   Sample testimonial: {first_testimonial.get('name', 'N/A')} - {first_testimonial.get('role', 'N/A')}")
                return True
            else:
                print(f"   ❌ Expected 3 testimonials, got {len(testimonials)}")
                return False
        else:
            print(f"   ❌ Testimonials request failed with status {response.status_code}")
            print(f"   Response: {response.text}")
            return False
    except Exception as e:
        print(f"   ❌ Testimonials request error: {e}")
        return False

def test_get_services():
    """Test GET /api/services - should return 4 services"""
    print("\n🔍 Testing GET /api/services...")
    try:
        response = requests.get(f"{API_BASE}/services")
        print(f"   Status: {response.status_code}")
        
        if response.status_code == 200:
            services = response.json()
            print(f"   Services count: {len(services)}")
            
            if len(services) == 4:
                # Verify service structure
                first_service = services[0] if services else {}
                required_fields = ['title', 'description', 'color']
                missing_fields = []
                for field in required_fields:
                    if field not in first_service:
                        missing_fields.append(field)
                
                if missing_fields:
                    print(f"   ❌ First service missing fields: {missing_fields}")
                    return False
                
                print("   ✅ Services endpoint working correctly")
                print(f"   Sample service: {first_service.get('title', 'N/A')}")
                return True
            else:
                print(f"   ❌ Expected 4 services, got {len(services)}")
                return False
        else:
            print(f"   ❌ Services request failed with status {response.status_code}")
            print(f"   Response: {response.text}")
            return False
    except Exception as e:
        print(f"   ❌ Services request error: {e}")
        return False

def test_post_contact():
    """Test POST /api/contact - should accept contact form and return stored message"""
    print("\n🔍 Testing POST /api/contact...")
    try:
        # Prepare test contact message
        test_message = {
            "name": "Alice Rodriguez",
            "email": "alice.rodriguez@gamedev.studio", 
            "projectType": "Game Art Commission",
            "message": "Hi! I'm developing an indie RPG and would love to discuss pixel art character designs for our main protagonists. Your portfolio shows exactly the style we're looking for!"
        }
        
        response = requests.post(
            f"{API_BASE}/contact",
            json=test_message,
            headers={"Content-Type": "application/json"}
        )
        print(f"   Status: {response.status_code}")
        
        if response.status_code == 200:
            result = response.json()
            
            # Verify response structure
            required_fields = ['id', 'name', 'email', 'message', 'createdAt']
            missing_fields = []
            for field in required_fields:
                if field not in result:
                    missing_fields.append(field)
            
            if missing_fields:
                print(f"   ❌ Response missing fields: {missing_fields}")
                return False
            
            # Verify data integrity
            if (result['name'] == test_message['name'] and 
                result['email'] == test_message['email'] and 
                result['message'] == test_message['message']):
                print("   ✅ Contact form submission working correctly")
                print(f"   Stored message ID: {result.get('id', 'N/A')}")
                print(f"   Created at: {result.get('createdAt', 'N/A')}")
                return True
            else:
                print(f"   ❌ Data mismatch in stored message")
                print(f"   Expected: {test_message}")
                print(f"   Got: {result}")
                return False
        else:
            print(f"   ❌ Contact form submission failed with status {response.status_code}")
            print(f"   Response: {response.text}")
            return False
    except Exception as e:
        print(f"   ❌ Contact form submission error: {e}")
        return False

def test_get_contact_messages():
    """Test GET /api/contact - should return previously submitted messages"""
    print("\n🔍 Testing GET /api/contact...")
    try:
        response = requests.get(f"{API_BASE}/contact")
        print(f"   Status: {response.status_code}")
        
        if response.status_code == 200:
            messages = response.json()
            print(f"   Contact messages count: {len(messages)}")
            
            if len(messages) > 0:
                # Verify message structure
                first_message = messages[0]
                required_fields = ['id', 'name', 'email', 'message', 'createdAt']
                missing_fields = []
                for field in required_fields:
                    if field not in first_message:
                        missing_fields.append(field)
                
                if missing_fields:
                    print(f"   ❌ First message missing fields: {missing_fields}")
                    return False
                
                print("   ✅ Contact messages retrieval working correctly")
                print(f"   Latest message from: {first_message.get('name', 'N/A')}")
                return True
            else:
                print("   ⚠️ No contact messages found (this may be expected for fresh database)")
                return True
        else:
            print(f"   ❌ Contact messages retrieval failed with status {response.status_code}")
            print(f"   Response: {response.text}")
            return False
    except Exception as e:
        print(f"   ❌ Contact messages retrieval error: {e}")
        return False

def run_all_tests():
    """Run all backend API tests"""
    print("🚀 Starting Pixel_Craft Backend API Tests")
    print(f"   Backend URL: {BACKEND_URL}")
    print(f"   API Base: {API_BASE}")
    print("=" * 60)
    
    tests = [
        ("Health Check", test_health_check),
        ("Profile Endpoint", test_get_profile),
        ("Projects Endpoint", test_get_projects),
        ("Skills Endpoint", test_get_skills),
        ("Testimonials Endpoint", test_get_testimonials),
        ("Services Endpoint", test_get_services),
        ("Contact Form Submission", test_post_contact),
        ("Contact Messages Retrieval", test_get_contact_messages)
    ]
    
    results = []
    for test_name, test_func in tests:
        result = test_func()
        results.append((test_name, result))
    
    # Summary
    print("\n" + "=" * 60)
    print("📊 TEST SUMMARY")
    print("=" * 60)
    
    passed = 0
    failed = 0
    
    for test_name, result in results:
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{test_name:.<40} {status}")
        if result:
            passed += 1
        else:
            failed += 1
    
    print(f"\nTotal: {len(results)} | Passed: {passed} | Failed: {failed}")
    
    if failed == 0:
        print("🎉 All backend API tests passed!")
        return True
    else:
        print(f"⚠️ {failed} test(s) failed!")
        return False

if __name__ == "__main__":
    success = run_all_tests()
    sys.exit(0 if success else 1)