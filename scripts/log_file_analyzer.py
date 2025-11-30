#!/usr/bin/env python3

import re
import sys
from collections import Counter
from datetime import datetime

def parse_log_line(line):
    ip_pattern = r'(\d+\.\d+\.\d+\.\d+)'
    status_pattern = r'\s(\d{3})\s'
    path_pattern = r'"(?:GET|POST|PUT|DELETE|HEAD|OPTIONS)\s+([^\s]+)'
    
    ip_match = re.search(ip_pattern, line)
    status_match = re.search(status_pattern, line)
    path_match = re.search(path_pattern, line)
    
    ip = ip_match.group(1) if ip_match else None
    status = status_match.group(1) if status_match else None
    path = path_match.group(1) if path_match else None
    
    return ip, status, path

def analyze_log_file(log_file_path):
    try:
        with open(log_file_path, 'r', encoding='utf-8', errors='ignore') as f:
            lines = f.readlines()
    except FileNotFoundError:
        print(f"Error: Log file '{log_file_path}' not found.")
        sys.exit(1)
    except Exception as e:
        print(f"Error reading log file: {e}")
        sys.exit(1)
    
    status_codes = []
    paths = []
    ip_addresses = []
    error_404_count = 0
    
    for line in lines:
        ip, status, path = parse_log_line(line)
        
        if status:
            status_codes.append(status)
            if status == '404':
                error_404_count += 1
        
        if path:
            paths.append(path)
        
        if ip:
            ip_addresses.append(ip)
    
    return {
        'total_requests': len(lines),
        'error_404_count': error_404_count,
        'paths': paths,
        'ip_addresses': ip_addresses,
        'status_codes': status_codes
    }

def generate_report(analysis_results):
    print("=" * 70)
    print("Web Server Log Analysis Report")
    print("=" * 70)
    print(f"Generated: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n")
    
    print(f"Total Requests: {analysis_results['total_requests']}")
    print(f"404 Errors: {analysis_results['error_404_count']}\n")
    
    print("-" * 70)
    print("Most Requested Pages (Top 10):")
    print("-" * 70)
    path_counter = Counter(analysis_results['paths'])
    for path, count in path_counter.most_common(10):
        print(f"  {count:>6} requests - {path}")
    
    print("\n" + "-" * 70)
    print("IP Addresses with Most Requests (Top 10):")
    print("-" * 70)
    ip_counter = Counter(analysis_results['ip_addresses'])
    for ip, count in ip_counter.most_common(10):
        print(f"  {count:>6} requests - {ip}")
    
    print("\n" + "-" * 70)
    print("HTTP Status Code Distribution:")
    print("-" * 70)
    status_counter = Counter(analysis_results['status_codes'])
    for status, count in sorted(status_counter.items()):
        print(f"  {status}: {count:>6} requests")
    
    print("\n" + "=" * 70)

def main():
    if len(sys.argv) < 2:
        print("Usage: python log_file_analyzer.py <log_file_path>")
        print("Example: python log_file_analyzer.py /var/log/apache2/access.log")
        sys.exit(1)
    
    log_file_path = sys.argv[1]
    
    print(f"Analyzing log file: {log_file_path}\n")
    
    analysis_results = analyze_log_file(log_file_path)
    generate_report(analysis_results)

if __name__ == "__main__":
    main()

