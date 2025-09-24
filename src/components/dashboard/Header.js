"use client";

import { Bell, Search, User } from "lucide-react";
import { usePathname } from "next/navigation";

const generateBreadcrumb = () => {
  const pathname = usePathname();
  const paths = pathname.split('/').filter(Boolean);
  const breadcrumbs = [];
  let currentPath = '';

  paths.forEach((path, index) => {
    currentPath += `/${path}`;
    const label = path.charAt(0).toUpperCase() + path.slice(1); // Capitalize
    breadcrumbs.push(
      <span key={index} className={index === paths.length - 1 ? "text-gray-900 font-medium" : ""}>
        {label}
      </span>
    );
    if (index < paths.length - 1) {
      breadcrumbs.push(<span key={`sep-${index}`}> / </span>);
    }
  });

  return breadcrumbs;
};

            
export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
       {/* Breadcrumb */}
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  {generateBreadcrumb()}
                </div>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          {/* <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div> */}
          {/* Notifications */}
          {/* <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button> */}

          {/* User Profile */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-gray-600" />
            </div>
            {/* <div className="hidden md:block">
              <div className="text-sm font-medium text-gray-900">John Doe</div>
              <div className="text-xs text-gray-600">Admin</div>
            </div> */}
          </div>
        </div>
      </div>
    </header>
  );
}