import re

with open('new_svg.txt', 'r', encoding='utf-8') as f:
    svg_content = f.read().strip()

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# The corrupted version starts at: <ul data-cy="nav-right"
# And it ends somewhere inside the SVG string that was sliced.
# Actually, it's easier to find the text before and after.

header_before = """            <div class="nav-right">"""

footer_after = """        <div class="filters-container">"""

valid_middle_content = f"""
                <div class="search-bar">
                    <svg class="icon search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="11" cy="11" r="7"></circle>
                        <line x1="20" y1="20" x2="16" y2="16"></line>
                    </svg>
                    <input type="text" placeholder="Search">
                    <div class="search-divider"></div>
                    <div class="search-dropdown">
                        Jobs
                        <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M3.5 5.25L7 8.75L10.5 5.25" stroke="currentColor" stroke-width="1.5"
                                stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </div>
                </div>
                <div class="nav-icons">
                    <a href="#" aria-label="Help">
                        <svg class="icon header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                            <path d="M12 17h.01"></path>
                        </svg>
                    </a>
                    <a href="#" aria-label="Notifications">
                        <svg class="icon header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                        </svg>
                    </a>
                    <a href="#" aria-label="Apps">
                        <svg class="icon header-icon svg-apps" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="8.5" r="4.5"></circle>
                            <circle cx="12" cy="15.5" r="4.5"></circle>
                            <circle cx="8.5" cy="12" r="4.5"></circle>
                            <circle cx="15.5" cy="12" r="4.5"></circle>
                        </svg>
                    </a>
                    <div class="profile-pic">
                        <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                            alt="Profile">
                    </div>
                </div>
            </div>
        </div>
    </nav>

    <!-- Main Content -->
    <main class="container">
        <h1 class="page-title">Connects History</h1>

        <div class="top-section">
            <div class="balance-card">
            <div class="balance-info">
                <p class="balance-label">My balance</p>
                <div class="balance-amount">112 Connects</div>
                <button class="btn-buy">Buy Connects</button>
            </div>
            {svg_content}
            </div>
        </div>
"""

# Extract the header and footer using regex
match = re.search(r'(?s)(.*?)<div class="nav-right">.*?<div class="filters-container">(.*)', html)
if match:
    new_html = match.group(1) + header_before + valid_middle_content + footer_after + match.group(2)
    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(new_html)
    print("RESTORED SUCCESSFULLY")
else:
    print("FAILED TO MATCH REGEX")
