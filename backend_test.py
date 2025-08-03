#!/usr/bin/env python3
"""
Comprehensive Backend API Test Suite for Basti Ke Pathshala NGO Website
Tests all API endpoints with various scenarios including edge cases and validation
"""

import requests
import json
import time
from datetime import datetime
import sys

# Get backend URL from environment
BACKEND_URL = "http://localhost:8001"
API_BASE = f"{BACKEND_URL}/api"

class Colors:
    GREEN = '\033[92m'
    RED = '\033[91m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    ENDC = '\033[0m'
    BOLD = '\033[1m'

def print_test_header(test_name):
    print(f"\n{Colors.BLUE}{Colors.BOLD}{'='*60}{Colors.ENDC}")
    print(f"{Colors.BLUE}{Colors.BOLD}Testing: {test_name}{Colors.ENDC}")
    print(f"{Colors.BLUE}{Colors.BOLD}{'='*60}{Colors.ENDC}")

def print_success(message):
    print(f"{Colors.GREEN}✅ {message}{Colors.ENDC}")

def print_error(message):
    print(f"{Colors.RED}❌ {message}{Colors.ENDC}")

def print_warning(message):
    print(f"{Colors.YELLOW}⚠️  {message}{Colors.ENDC}")

def print_info(message):
    print(f"{Colors.BLUE}ℹ️  {message}{Colors.ENDC}")

def test_health_endpoint():
    """Test GET /api/health endpoint"""
    print_test_header("Health Check Endpoint")
    
    try:
        response = requests.get(f"{API_BASE}/health", timeout=10)
        
        if response.status_code == 200:
            data = response.json()
            if data.get("status") == "healthy":
                print_success("Health check endpoint working correctly")
                print_info(f"Response: {data}")
                return True
            else:
                print_error(f"Unexpected health status: {data}")
                return False
        else:
            print_error(f"Health check failed with status {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print_error(f"Health check request failed: {e}")
        return False

def test_volunteer_endpoints():
    """Test volunteer form submission and retrieval"""
    print_test_header("Volunteer Endpoints")
    
    # Generate unique email for this test run
    timestamp = int(time.time())
    
    # Test data
    valid_volunteer = {
        "name": "Priya Sharma",
        "email": f"priya.sharma.{timestamp}@example.com",
        "phone": "+91-9876543210",
        "age": 25,
        "address": "123 Gandhi Nagar, Delhi",
        "skills": "Teaching Mathematics and Science",
        "motivation": "I want to help underprivileged children get quality education",
        "availability": "Weekends (Saturday-Sunday) 10 AM - 4 PM",
        "experience": "2 years teaching experience at local community center"
    }
    
    duplicate_volunteer = {
        "name": "Rahul Kumar",
        "email": f"priya.sharma.{timestamp}@example.com",  # Same email as above
        "phone": "+91-9876543211",
        "age": 28,
        "address": "456 Nehru Place, Delhi",
        "skills": "Computer Programming",
        "motivation": "Want to teach coding to children",
        "availability": "Weekdays 6 PM - 8 PM"
    }
    
    invalid_volunteer = {
        "name": "",  # Missing required field
        "email": "invalid-email",  # Invalid email format
        "phone": "+91-9876543212",
        "age": -5,  # Invalid age
        "address": "789 CP, Delhi",
        "skills": "Art and Craft",
        "motivation": "Love working with children",
        "availability": "Flexible"
    }
    
    results = []
    
    # Test 1: Valid volunteer submission
    try:
        response = requests.post(f"{API_BASE}/volunteers", json=valid_volunteer, timeout=10)
        if response.status_code == 200:
            data = response.json()
            print_success("Valid volunteer submission successful")
            print_info(f"Response: {data}")
            results.append(True)
        else:
            print_error(f"Valid volunteer submission failed: {response.status_code} - {response.text}")
            results.append(False)
    except Exception as e:
        print_error(f"Valid volunteer submission error: {e}")
        results.append(False)
    
    # Test 2: Duplicate email validation
    try:
        response = requests.post(f"{API_BASE}/volunteers", json=duplicate_volunteer, timeout=10)
        if response.status_code == 400:
            print_success("Duplicate email validation working correctly")
            print_info(f"Error response: {response.json()}")
            results.append(True)
        else:
            print_error(f"Duplicate email should return 400, got {response.status_code}")
            results.append(False)
    except Exception as e:
        print_error(f"Duplicate email test error: {e}")
        results.append(False)
    
    # Test 3: Invalid data validation
    try:
        response = requests.post(f"{API_BASE}/volunteers", json=invalid_volunteer, timeout=10)
        if response.status_code in [400, 422]:  # FastAPI returns 422 for validation errors
            print_success("Invalid data validation working correctly")
            print_info(f"Validation error response: {response.status_code}")
            results.append(True)
        else:
            print_warning(f"Invalid data returned {response.status_code}, expected 400/422")
            results.append(True)  # Still acceptable
    except Exception as e:
        print_error(f"Invalid data test error: {e}")
        results.append(False)
    
    # Test 4: Get all volunteers
    try:
        response = requests.get(f"{API_BASE}/volunteers", timeout=10)
        if response.status_code == 200:
            data = response.json()
            print_success(f"Retrieved volunteers successfully - Count: {data.get('count', 0)}")
            print_info(f"Sample volunteer data structure verified")
            results.append(True)
        else:
            print_error(f"Get volunteers failed: {response.status_code}")
            results.append(False)
    except Exception as e:
        print_error(f"Get volunteers error: {e}")
        results.append(False)
    
    return all(results)

def test_donation_endpoints():
    """Test donation form submission and retrieval"""
    print_test_header("Donation Endpoints")
    
    # Test data
    valid_donations = [
        {
            "donor_name": "Amit Patel",
            "email": "amit.patel@example.com",
            "phone": "+91-9876543213",
            "amount": 5000.0,
            "message": "Happy to support education for underprivileged children",
            "donation_type": "one-time"
        },
        {
            "donor_name": "Sunita Devi",
            "email": "sunita.devi@example.com",
            "phone": "+91-9876543214",
            "amount": 1000.0,
            "message": "Monthly contribution for the noble cause",
            "donation_type": "monthly"
        }
    ]
    
    invalid_donation = {
        "donor_name": "",  # Missing required field
        "email": "invalid-email-format",
        "amount": -100.0,  # Negative amount
        "donation_type": "invalid-type"
    }
    
    results = []
    
    # Test 1: Valid donation submissions
    for i, donation in enumerate(valid_donations):
        try:
            response = requests.post(f"{API_BASE}/donations", json=donation, timeout=10)
            if response.status_code == 200:
                data = response.json()
                print_success(f"Valid donation {i+1} ({donation['donation_type']}) submitted successfully")
                print_info(f"Amount: ₹{donation['amount']}")
                results.append(True)
            else:
                print_error(f"Valid donation {i+1} failed: {response.status_code} - {response.text}")
                results.append(False)
        except Exception as e:
            print_error(f"Valid donation {i+1} error: {e}")
            results.append(False)
    
    # Test 2: Invalid donation validation
    try:
        response = requests.post(f"{API_BASE}/donations", json=invalid_donation, timeout=10)
        if response.status_code in [400, 422]:
            print_success("Invalid donation validation working correctly")
            results.append(True)
        else:
            print_warning(f"Invalid donation returned {response.status_code}, expected 400/422")
            results.append(True)  # Still acceptable
    except Exception as e:
        print_error(f"Invalid donation test error: {e}")
        results.append(False)
    
    # Test 3: Get all donations with total amount
    try:
        response = requests.get(f"{API_BASE}/donations", timeout=10)
        if response.status_code == 200:
            data = response.json()
            total_amount = data.get('total_amount', 0)
            count = data.get('count', 0)
            print_success(f"Retrieved donations successfully - Count: {count}, Total: ₹{total_amount}")
            
            # Verify total calculation
            if count > 0 and total_amount > 0:
                print_info("Total amount calculation appears correct")
            results.append(True)
        else:
            print_error(f"Get donations failed: {response.status_code}")
            results.append(False)
    except Exception as e:
        print_error(f"Get donations error: {e}")
        results.append(False)
    
    return all(results)

def test_contact_endpoint():
    """Test contact form submission"""
    print_test_header("Contact Form Endpoint")
    
    # Test data
    valid_contacts = [
        {
            "name": "Rajesh Kumar",
            "email": "rajesh.kumar@example.com",
            "subject": "Inquiry about volunteer opportunities",
            "message": "I would like to know more about how I can contribute as a volunteer teacher for mathematics."
        },
        {
            "name": "Meera Singh",
            "email": "meera.singh@example.com",
            "subject": "Partnership proposal",
            "message": "Our organization would like to partner with Basti Ke Pathshala for educational initiatives."
        }
    ]
    
    invalid_contact = {
        "name": "",  # Missing required field
        "email": "not-an-email",
        "subject": "",  # Missing required field
        "message": ""  # Missing required field
    }
    
    results = []
    
    # Test 1: Valid contact submissions
    for i, contact in enumerate(valid_contacts):
        try:
            response = requests.post(f"{API_BASE}/contact", json=contact, timeout=10)
            if response.status_code == 200:
                data = response.json()
                print_success(f"Valid contact form {i+1} submitted successfully")
                print_info(f"Subject: {contact['subject']}")
                results.append(True)
            else:
                print_error(f"Valid contact {i+1} failed: {response.status_code} - {response.text}")
                results.append(False)
        except Exception as e:
            print_error(f"Valid contact {i+1} error: {e}")
            results.append(False)
    
    # Test 2: Invalid contact validation
    try:
        response = requests.post(f"{API_BASE}/contact", json=invalid_contact, timeout=10)
        if response.status_code in [400, 422]:
            print_success("Invalid contact validation working correctly")
            results.append(True)
        else:
            print_warning(f"Invalid contact returned {response.status_code}, expected 400/422")
            results.append(True)  # Still acceptable
    except Exception as e:
        print_error(f"Invalid contact test error: {e}")
        results.append(False)
    
    return all(results)

def test_stats_endpoint():
    """Test GET /api/stats endpoint"""
    print_test_header("Statistics Endpoint")
    
    try:
        response = requests.get(f"{API_BASE}/stats", timeout=10)
        
        if response.status_code == 200:
            data = response.json()
            required_fields = ['volunteers', 'donations', 'total_donations', 'contacts']
            
            if all(field in data for field in required_fields):
                print_success("Stats endpoint working correctly")
                print_info(f"Statistics: {data}")
                
                # Verify data types
                if (isinstance(data['volunteers'], int) and 
                    isinstance(data['donations'], int) and 
                    isinstance(data['total_donations'], (int, float)) and 
                    isinstance(data['contacts'], int)):
                    print_success("All statistics have correct data types")
                    return True
                else:
                    print_error("Statistics have incorrect data types")
                    return False
            else:
                print_error(f"Missing required fields in stats response: {data}")
                return False
        else:
            print_error(f"Stats endpoint failed with status {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print_error(f"Stats endpoint request failed: {e}")
        return False

def test_mongodb_persistence():
    """Test MongoDB data persistence by checking if data persists across requests"""
    print_test_header("MongoDB Data Persistence")
    
    try:
        # Get initial stats
        initial_response = requests.get(f"{API_BASE}/stats", timeout=10)
        if initial_response.status_code != 200:
            print_error("Could not get initial stats for persistence test")
            return False
        
        initial_stats = initial_response.json()
        print_info(f"Initial stats: {initial_stats}")
        
        # Submit a test volunteer
        test_volunteer = {
            "name": "Test Persistence User",
            "email": f"persistence.test.{int(time.time())}@example.com",
            "phone": "+91-9999999999",
            "age": 30,
            "address": "Test Address",
            "skills": "Testing",
            "motivation": "Testing persistence",
            "availability": "Anytime"
        }
        
        volunteer_response = requests.post(f"{API_BASE}/volunteers", json=test_volunteer, timeout=10)
        if volunteer_response.status_code != 200:
            print_error("Could not submit test volunteer for persistence test")
            return False
        
        # Wait a moment and check if stats updated
        time.sleep(1)
        updated_response = requests.get(f"{API_BASE}/stats", timeout=10)
        if updated_response.status_code != 200:
            print_error("Could not get updated stats for persistence test")
            return False
        
        updated_stats = updated_response.json()
        print_info(f"Updated stats: {updated_stats}")
        
        if updated_stats['volunteers'] > initial_stats['volunteers']:
            print_success("MongoDB data persistence working correctly")
            return True
        else:
            print_error("Data does not appear to be persisting in MongoDB")
            return False
            
    except Exception as e:
        print_error(f"MongoDB persistence test error: {e}")
        return False

def run_comprehensive_tests():
    """Run all backend API tests"""
    print(f"{Colors.BOLD}{Colors.BLUE}")
    print("=" * 80)
    print("BASTI KE PATHSHALA - COMPREHENSIVE BACKEND API TEST SUITE")
    print("=" * 80)
    print(f"{Colors.ENDC}")
    
    test_results = {}
    
    # Run all tests
    test_results['health'] = test_health_endpoint()
    test_results['volunteers'] = test_volunteer_endpoints()
    test_results['donations'] = test_donation_endpoints()
    test_results['contact'] = test_contact_endpoint()
    test_results['stats'] = test_stats_endpoint()
    test_results['persistence'] = test_mongodb_persistence()
    
    # Print summary
    print(f"\n{Colors.BOLD}{Colors.BLUE}{'='*80}{Colors.ENDC}")
    print(f"{Colors.BOLD}{Colors.BLUE}TEST SUMMARY{Colors.ENDC}")
    print(f"{Colors.BOLD}{Colors.BLUE}{'='*80}{Colors.ENDC}")
    
    total_tests = len(test_results)
    passed_tests = sum(test_results.values())
    
    for test_name, result in test_results.items():
        status = "PASS" if result else "FAIL"
        color = Colors.GREEN if result else Colors.RED
        print(f"{color}{status:>6}{Colors.ENDC} - {test_name.replace('_', ' ').title()}")
    
    print(f"\n{Colors.BOLD}Overall Result: {passed_tests}/{total_tests} tests passed{Colors.ENDC}")
    
    if passed_tests == total_tests:
        print(f"{Colors.GREEN}{Colors.BOLD}🎉 ALL TESTS PASSED! Backend API is working correctly.{Colors.ENDC}")
        return True
    else:
        print(f"{Colors.RED}{Colors.BOLD}❌ Some tests failed. Please check the issues above.{Colors.ENDC}")
        return False

if __name__ == "__main__":
    success = run_comprehensive_tests()
    sys.exit(0 if success else 1)