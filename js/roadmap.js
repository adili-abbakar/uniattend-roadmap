window.ROADMAP = [
  {
    "id": "0",
    "title": "Project Preparation",
    "subtitle": "Establish the development environment, repository rules and project structure.",
    "goal": "Both applications are runnable, the repository is understood, and the development workflow is documented.",
    "tracks": [
      {
        "name": "Laravel / Website",
        "tasks": [
          "Inspect the fresh Laravel installation and existing routes.",
          "Verify PHP, Composer and Laravel versions.",
          "Configure and verify the MySQL connection.",
          "Inspect the application structure and existing dependencies.",
          "Configure the testing environment and confirm tests run.",
          "Establish backend folder organization and API conventions."
        ]
      },
      {
        "name": "Flutter",
        "tasks": [
          "Inspect the existing Flutter application and its dependencies.",
          "Verify Flutter and Dart versions.",
          "Inspect the existing SQLite implementation.",
          "Identify obsolete authentication and synchronization code.",
          "Confirm Android, iOS, Windows, Linux and macOS support.",
          "Run the existing test suite and confirm the application builds."
        ]
      },
      {
        "name": "Shared",
        "tasks": [
          "Confirm the repository structure and working directory.",
          "Create and verify the main and develop branches.",
          "Create the documentation structure.",
          "Establish naming, database, API and coding conventions.",
          "Record the agreed system architecture and development rules."
        ]
      }
    ],
    "branch": {
      "create": [
        "feature/project-documentation",
        "feature/laravel-preparation",
        "feature/flutter-preparation"
      ],
      "from": "develop",
      "merge": "develop",
      "notes": "Create each feature branch from the latest develop. Keep documentation, Laravel preparation and Flutter preparation independently reviewable."
    },
    "testing": [
      "Laravel installation starts and connects to MySQL.",
      "Migrations execute and backend tests run.",
      "Flutter builds on the available target platforms and existing tests run.",
      "No required existing functionality or user changes are accidentally removed.",
      "Repository structure and documentation agree with the actual project."
    ]
  },
  {
    "id": "1",
    "title": "Architecture & Database Design",
    "subtitle": "Agree on the system design before implementing major business features.",
    "goal": "Approved database design, API contracts, offline rules and security model.",
    "tracks": [
      {
        "name": "Laravel / Backend",
        "tasks": [
          "Design institutions and institution memberships.",
          "Design users, roles and permissions.",
          "Design academic entities and their relationships.",
          "Design attendance and participation entities.",
          "Design device registration and synchronization tables.",
          "Design audit logging and tenant ownership rules.",
          "Define API response, validation and error conventions."
        ]
      },
      {
        "name": "Flutter",
        "tasks": [
          "Define presentation, provider/state, service, model and database layers.",
          "Design the SQLite schema and migration strategy.",
          "Define local session and secure token storage responsibilities.",
          "Define local change tracking and outbox responsibilities.",
          "Define offline behavior and local data ownership."
        ]
      },
      {
        "name": "Shared",
        "tasks": [
          "Create an entity-relationship diagram.",
          "Document every database table, key and relationship.",
          "Document API endpoints, request bodies and response shapes.",
          "Document first-login and initial-provisioning flows.",
          "Document synchronization, conflict and offline-operation rules.",
          "Document the security and multi-tenancy model."
        ]
      }
    ],
    "branch": {
      "create": [
        "feature/database-design",
        "feature/api-specification",
        "feature/flutter-architecture",
        "feature/security-architecture"
      ],
      "from": "develop",
      "merge": "develop",
      "notes": "These branches primarily produce reviewed specifications. Resolve disagreements before implementation branches depend on them."
    },
    "testing": [
      "Review relationships, constraints and ownership rules.",
      "Verify every institution-owned record has a clear tenant boundary.",
      "Review API contracts for consistent naming and error formats.",
      "Confirm Flutter and Laravel agree on identifiers and data types.",
      "Walk through offline login, provisioning and synchronization scenarios."
    ]
  },
  {
    "id": "2",
    "title": "Backend & Flutter Foundations",
    "subtitle": "Build the technical foundations and prove Flutter can communicate with Laravel.",
    "goal": "A working versioned API and a Flutter API client with reliable error handling.",
    "tracks": [
      {
        "name": "Laravel / Backend",
        "tasks": [
          "Configure versioned API routes under /api/v1.",
          "Implement standard success and error response formats.",
          "Establish request validation conventions.",
          "Implement centralized exception handling.",
          "Configure application logging.",
          "Create a health-check endpoint.",
          "Establish service organization and automated API tests."
        ]
      },
      {
        "name": "Flutter",
        "tasks": [
          "Establish the agreed Flutter application architecture.",
          "Implement the HTTP API client and base URL configuration.",
          "Implement JSON serialization and parsing.",
          "Implement API error and timeout handling.",
          "Implement connectivity detection without making offline use depend on it.",
          "Establish environment configuration and application logging.",
          "Create unit and service test foundations."
        ]
      },
      {
        "name": "Integration",
        "tasks": [
          "Call the Laravel health endpoint from Flutter.",
          "Verify response parsing and error handling.",
          "Verify a network failure does not crash the application."
        ]
      }
    ],
    "branch": {
      "create": [
        "feature/laravel-api-foundation",
        "feature/flutter-api-client",
        "feature/flutter-app-foundation"
      ],
      "from": "develop",
      "merge": "develop",
      "notes": "The API foundation should be agreed before Flutter depends on response formats. Test the actual Flutter-to-Laravel connection before merging the integration work."
    },
    "testing": [
      "Laravel health endpoint responds correctly.",
      "Validation errors use the agreed response structure.",
      "Backend tests pass.",
      "Flutter parses successful responses correctly.",
      "Flutter handles server errors, timeouts and unavailable networks.",
      "Flutter and Laravel pass the health-endpoint integration test."
    ]
  },
  {
    "id": "3",
    "title": "Multi-Institution & Administration",
    "subtitle": "Build institution isolation, memberships, roles and platform administration.",
    "goal": "Administrators can manage institutions and users cannot cross institution boundaries.",
    "tracks": [
      {
        "name": "Laravel / Backend",
        "tasks": [
          "Implement institution records and lifecycle status.",
          "Implement institution memberships.",
          "Implement roles and permissions.",
          "Enforce tenant scoping and authorization in backend policies/services.",
          "Implement institution settings.",
          "Implement audit logs for administrative actions."
        ]
      },
      {
        "name": "Administration Website",
        "tasks": [
          "Build super-administrator login and dashboard.",
          "Build institution listing and search.",
          "Build institution creation and editing.",
          "Build institution activation and suspension.",
          "Build institution administrator management.",
          "Build role and permission management.",
          "Display platform-level statistics."
        ]
      },
      {
        "name": "Flutter",
        "tasks": [
          "Implement institution context for the signed-in lecturer.",
          "Store the authorized institution identifier locally.",
          "Ensure local repositories are scoped to the active account and institution.",
          "Handle institution context changes safely."
        ]
      }
    ],
    "branch": {
      "create": [
        "feature/multi-tenancy",
        "feature/platform-administration",
        "feature/institution-administration",
        "feature/flutter-institution-context"
      ],
      "from": "develop",
      "merge": "develop",
      "notes": "Merge and test the backend tenancy foundation first. Website and Flutter work must build on the real authorization rules, not duplicate security in the UI."
    },
    "testing": [
      "Create at least two institutions with separate administrators.",
      "Attempt cross-institution reads and writes and verify they are rejected.",
      "Verify roles and permissions are enforced by Laravel.",
      "Test institution activation and suspension.",
      "Verify Flutter stores and uses the correct institution context."
    ]
  },
  {
    "id": "4",
    "title": "Authentication & Account Provisioning",
    "subtitle": "Administrators create lecturer accounts on the website; Flutter users sign in online once.",
    "goal": "A lecturer can sign in online, restore their session after restart and continue normal work offline.",
    "tracks": [
      {
        "name": "Laravel / Backend",
        "tasks": [
          "Implement lecturer account creation and password hashing.",
          "Implement login and logout API endpoints.",
          "Implement authenticated-user/profile endpoint.",
          "Implement token issuance and revocation using the agreed auth approach.",
          "Implement account activation and suspension checks.",
          "Implement login throttling and password-reset flow.",
          "Implement device registration and session management."
        ]
      },
      {
        "name": "Administration Website",
        "tasks": [
          "Build lecturer account creation form.",
          "Build lecturer account editing and profile view.",
          "Assign institution membership and lecturer role.",
          "Assign courses or academic responsibilities when available.",
          "Activate and suspend lecturer accounts.",
          "Provide authorized password-reset workflow.",
          "List registered devices and allow administrators to revoke sessions."
        ]
      },
      {
        "name": "Flutter",
        "tasks": [
          "Build the login interface and credential validation.",
          "Connect login to the Laravel API.",
          "Store authentication tokens in platform secure storage.",
          "Store only non-sensitive session metadata in SharedPreferences.",
          "Restore the local session after application restart.",
          "Implement logout and appropriate local-session cleanup.",
          "Handle invalid credentials, revoked sessions and server errors."
        ]
      },
      {
        "name": "Integration",
        "tasks": [
          "Create a lecturer account through the website.",
          "Sign in to Flutter using that account while online.",
          "Restart Flutter and verify session restoration.",
          "Disconnect the internet and verify normal local access remains available."
        ]
      }
    ],
    "branch": {
      "create": [
        "feature/laravel-authentication",
        "feature/lecturer-account-management",
        "feature/flutter-authentication",
        "feature/flutter-session-management"
      ],
      "from": "develop",
      "merge": "develop",
      "notes": "Merge the Laravel authentication API first. Then update the Flutter authentication branch from develop and test it against the actual API before merging."
    },
    "testing": [
      "Valid credentials authenticate and invalid credentials are rejected.",
      "Suspended accounts cannot start a new online session.",
      "Protected API endpoints reject unauthenticated requests.",
      "Tokens can be revoked and passwords are never stored in plaintext.",
      "Only authorized website administrators can create lecturer accounts.",
      "Flutter session survives application restart.",
      "After first successful login and provisioning, normal local operations work offline."
    ]
  },
  {
    "id": "5",
    "title": "Offline Database & Initial Provisioning",
    "subtitle": "Create the local SQLite working environment and download only data assigned to each lecturer.",
    "goal": "A lecturer can complete initial setup online and then use the app offline, including after restart.",
    "tracks": [
      {
        "name": "Laravel / Backend",
        "tasks": [
          "Implement lecturer assignment retrieval.",
          "Implement authorized initial data provisioning.",
          "Implement dataset versioning and provisioning metadata.",
          "Implement paginated provisioning responses.",
          "Implement provisioning completion tracking.",
          "Ensure only the lecturer's assigned and authorized records are returned."
        ]
      },
      {
        "name": "Flutter",
        "tasks": [
          "Implement SQLite schema and versioned migrations.",
          "Implement local repositories and transaction handling.",
          "Implement initial data download and pagination.",
          "Store assigned courses, students and academic context locally.",
          "Store local attendance and other permitted working data.",
          "Implement durable local change tracking foundations.",
          "Implement offline startup and local session restoration."
        ]
      },
      {
        "name": "Integration",
        "tasks": [
          "Download the initial dataset for a lecturer.",
          "Verify unrelated courses and students are not downloaded.",
          "Interrupt a large download and verify safe recovery.",
          "Restart the application without internet and access local data."
        ]
      }
    ],
    "branch": {
      "create": [
        "feature/laravel-data-provisioning",
        "feature/flutter-sqlite-foundation",
        "feature/flutter-initial-download",
        "feature/flutter-offline-session"
      ],
      "from": "develop",
      "merge": "develop",
      "notes": "Agree on the provisioning contract first. Merge backend provisioning before Flutter's dependent download integration; independently test SQLite foundations."
    },
    "testing": [
      "Initial provisioning returns only authorized assigned data.",
      "Pagination handles large datasets.",
      "Interrupted provisioning can resume or safely restart.",
      "SQLite transactions preserve data integrity.",
      "Local data survives application restarts.",
      "Normal application operations do not require an online authorization check after initial setup."
    ]
  },
  {
    "id": "6",
    "title": "Academic Management",
    "subtitle": "Implement academic structures, students, courses, enrolments and lecturer assignments.",
    "goal": "Administrators manage academic data and lecturers can access their assigned data offline.",
    "tracks": [
      {
        "name": "Laravel / Backend",
        "tasks": [
          "Implement faculties and departments.",
          "Implement academic sessions and semesters.",
          "Implement levels and courses.",
          "Implement student records and enrolments.",
          "Implement lecturer-course assignments.",
          "Implement academic validation and API endpoints."
        ]
      },
      {
        "name": "Administration Website",
        "tasks": [
          "Build faculty and department management.",
          "Build academic session and semester management.",
          "Build level and course management.",
          "Build student registration and editing.",
          "Build student enrolment management.",
          "Build lecturer assignment interface."
        ]
      },
      {
        "name": "Flutter",
        "tasks": [
          "Build the lecturer dashboard.",
          "Build assigned course listing and course details.",
          "Build student lists and student profiles.",
          "Implement academic session selection where required.",
          "Implement local search and filtering.",
          "Ensure academic information remains accessible offline."
        ]
      }
    ],
    "branch": {
      "create": [
        "feature/academic-backend",
        "feature/admin-academic-management",
        "feature/flutter-academic-management",
        "feature/flutter-student-management"
      ],
      "from": "develop",
      "merge": "develop",
      "notes": "Merge backend schema and API changes first. Then integrate the website and Flutter branches against the latest develop."
    },
    "testing": [
      "Test academic relationships and database constraints.",
      "Test student enrolment and lecturer assignments.",
      "Verify provisioning reflects the correct assignments.",
      "Verify local search and filtering work offline.",
      "Verify unauthorized courses and students cannot be accessed.",
      "Run migration and regression tests."
    ]
  },
  {
    "id": "7",
    "title": "Attendance & Participation",
    "subtitle": "Implement lecture sessions, QR attendance, manual attendance and participation monitoring.",
    "goal": "Lecturers can record and review attendance offline with reliable records and audit history.",
    "tracks": [
      {
        "name": "Laravel / Backend",
        "tasks": [
          "Implement lecture sessions and attendance records.",
          "Implement attendance validation and duplicate prevention.",
          "Design and validate secure, session-scoped QR payloads.",
          "Implement participation records.",
          "Implement attendance audit history and correction authorization.",
          "Implement reporting endpoints."
        ]
      },
      {
        "name": "Administration Website",
        "tasks": [
          "Build attendance overview dashboard.",
          "Build course and student attendance reports.",
          "Build lecturer activity and participation reports.",
          "Build authorized attendance correction interface.",
          "Implement report export where required."
        ]
      },
      {
        "name": "Flutter",
        "tasks": [
          "Create and manage lecture sessions.",
          "Generate session QR codes.",
          "Scan QR codes and validate student identity.",
          "Record attendance locally.",
          "Implement manual attendance.",
          "Prevent duplicate attendance locally.",
          "Implement authorized attendance editing.",
          "Implement participation monitoring and attendance history.",
          "Display attendance statistics offline."
        ]
      }
    ],
    "branch": {
      "create": [
        "feature/attendance-backend",
        "feature/flutter-lecture-sessions",
        "feature/flutter-qr-attendance",
        "feature/flutter-manual-attendance",
        "feature/admin-attendance-reports"
      ],
      "from": "develop",
      "merge": "develop",
      "notes": "Define attendance and QR contracts before client implementation. Merge backend dependencies first, then test website and Flutter together."
    },
    "testing": [
      "Test QR payload validation and expiry/session binding.",
      "Test manual and QR attendance paths.",
      "Verify duplicate prevention.",
      "Test attendance recording while offline and after app restart.",
      "Verify attendance relationships and audit history.",
      "Verify reports against known test records.",
      "Test institution isolation and authorization."
    ]
  },
  {
    "id": "8",
    "title": "Synchronization Engine",
    "subtitle": "Implement reliable push/pull synchronization directly between Flutter and the Laravel API.",
    "goal": "Multiple authorized devices synchronize without losing or duplicating valid changes.",
    "tracks": [
      {
        "name": "Laravel / Backend",
        "tasks": [
          "Implement device management and device identity.",
          "Implement server-side change tracking and change feed.",
          "Implement synchronization checkpoints/cursors.",
          "Implement push endpoint and payload validation.",
          "Implement pull endpoint and incremental changes.",
          "Implement idempotency keys and duplicate request protection.",
          "Implement conflict detection and documented resolution rules.",
          "Implement synchronization audit logging and tombstones."
        ]
      },
      {
        "name": "Flutter",
        "tasks": [
          "Implement a durable local outbox.",
          "Commit business-data changes and outbox entries atomically.",
          "Implement push service and retry behavior.",
          "Implement pull service and checkpoint persistence.",
          "Implement idempotent operation handling.",
          "Implement conflict handling and user-visible sync status.",
          "Implement manual synchronization.",
          "Implement automatic synchronization when connectivity returns."
        ]
      },
      {
        "name": "Integration",
        "tasks": [
          "Test two devices recording changes while offline.",
          "Reconnect both devices and synchronize in both directions.",
          "Verify retries, partial failures and repeated requests.",
          "Verify deleted records are represented safely and history is retained."
        ]
      }
    ],
    "branch": {
      "create": [
        "feature/sync-database-foundation",
        "feature/laravel-sync-push",
        "feature/laravel-sync-pull",
        "feature/flutter-outbox",
        "feature/flutter-sync-engine",
        "feature/sync-conflict-resolution"
      ],
      "from": "develop",
      "merge": "develop",
      "notes": "Merge in dependency order: schema/change tracking, server push/pull contracts, Flutter outbox/client, then conflict resolution. Use a temporary integration branch if multiple unfinished branches must be tested together."
    },
    "testing": [
      "Offline changes survive app restarts.",
      "Business changes and outbox records are committed atomically.",
      "Repeated requests do not create duplicate records.",
      "Failed uploads retry safely.",
      "Partial synchronization resumes from valid checkpoints.",
      "Concurrent changes follow documented conflict rules.",
      "Two or more devices converge without losing valid records.",
      "Tenant boundaries and account permissions remain enforced on reconnect."
    ]
  },
  {
    "id": "9",
    "title": "Security & Reliability",
    "subtitle": "Harden the complete system and prove that it can recover from failures.",
    "goal": "The application passes security, recovery, integrity and performance checks.",
    "tracks": [
      {
        "name": "Laravel / Backend",
        "tasks": [
          "Perform a security and authorization audit.",
          "Run automated tenant-isolation tests.",
          "Verify API authentication and rate limiting.",
          "Verify database constraints and integrity.",
          "Automate database backups.",
          "Document and test database restoration.",
          "Verify audit logs and administrative actions.",
          "Run performance tests on representative data."
        ]
      },
      {
        "name": "Flutter",
        "tasks": [
          "Verify secure token storage on supported platforms.",
          "Test SQLite integrity and migrations.",
          "Test local account/session isolation.",
          "Test offline recovery and application crash recovery.",
          "Test interrupted synchronization recovery.",
          "Test large local datasets and performance.",
          "Run platform-specific tests."
        ]
      },
      {
        "name": "Integration",
        "tasks": [
          "Run full backend and Flutter test suites.",
          "Run cross-institution authorization tests.",
          "Test backup restoration and data consistency.",
          "Test interrupted network and synchronization scenarios.",
          "Run regression tests across completed milestones."
        ]
      }
    ],
    "branch": {
      "create": [
        "feature/security-hardening",
        "feature/backup-recovery",
        "feature/flutter-reliability",
        "feature/performance-optimization"
      ],
      "from": "develop",
      "merge": "develop",
      "notes": "Keep security fixes focused. Re-run the full relevant regression and integration suites after merging each change."
    },
    "testing": [
      "All backend tests pass.",
      "All Flutter tests pass on available target platforms.",
      "Cross-institution access is rejected.",
      "Interrupted operations recover without corrupting data.",
      "Backups restore successfully.",
      "Performance is acceptable with realistic datasets."
    ]
  },
  {
    "id": "10",
    "title": "Production Deployment & Release",
    "subtitle": "Deploy the Laravel website/API to a self-managed VPS and publish Flutter release builds.",
    "goal": "A tested production deployment is live and tagged as an approved release.",
    "tracks": [
      {
        "name": "Infrastructure / Laravel",
        "tasks": [
          "Prepare an Ubuntu Server VPS.",
          "Configure Nginx and PHP-FPM.",
          "Install and secure MySQL.",
          "Deploy Laravel with production environment configuration.",
          "Configure HTTPS and firewall rules.",
          "Configure queue workers and scheduled tasks.",
          "Configure automated backups and monitoring.",
          "Create the initial super administrator securely."
        ]
      },
      {
        "name": "Website",
        "tasks": [
          "Configure the production domain and HTTPS.",
          "Deploy and verify the administration website.",
          "Verify administrator login and institution management.",
          "Verify API availability and authorization.",
          "Verify production tenant isolation."
        ]
      },
      {
        "name": "Flutter",
        "tasks": [
          "Configure production API base URL.",
          "Build and test Android release.",
          "Build and test Windows release.",
          "Build and test Linux release.",
          "Build and test iOS release when a Mac build environment is available.",
          "Build and test macOS release when a Mac build environment is available.",
          "Test installation, upgrades and local database migrations."
        ]
      },
      {
        "name": "Release",
        "tasks": [
          "Prepare release notes and deployment instructions.",
          "Run the full release acceptance checklist.",
          "Create a release branch from approved develop.",
          "Resolve release blockers and merge fixes back into develop.",
          "Merge the approved release into main and create a version tag."
        ]
      }
    ],
    "branch": {
      "create": [
        "release/v1.0.0"
      ],
      "from": "develop",
      "merge": "main",
      "notes": "Use the actual next version number. Release branches are created only after develop passes milestone and release testing. Merge approved release fixes back into develop."
    },
    "testing": [
      "Production website and API work over HTTPS.",
      "Backups and restoration are verified.",
      "Authentication, tenant isolation and permissions work in production.",
      "Offline Flutter operations work after initial provisioning.",
      "Synchronization works against the production API.",
      "Release builds install and pass smoke tests on supported platforms."
    ]
  }
];
