# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project follows [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added
- Initial project structure
- Basic documentation
- Docker environment setup

## [0.1.0] - 2024-03-XX

### Added
- Project initialization
- Basic API framework built with FastAPI
- Database Schema Design
- Docker Compose Configuration
- arXiv Crawler implementation (planned)
- Basic frontend structure (planned)

### Changed
- None

### Deprecated
- None

### Removed
- None

### Fixed
- Fixed SQLAlchemy field name conflict (metadata renamed to a specific field name)
- Fixed configuration file loading paths
- Fixed Pydantic extra field validation issue

### Security
- None

---

## Version History

### [0.1.0] - Initial MVP Version
**Release date**: 2024-Q2 (planned)

**Features**:
- ✅ Core infrastructure setup
- ✅ Basic crawler system
- ✅ Content processing pipeline
- ✅ RESTful API
- ✅ Web interface

**Known Issues**:
- Limited to 5 sources
- Simple recommendation algorithm
- Single-server deployment

**Next Milestone**:
- Expand to 20 sources
- Improve the recommendation algorithm
- Add a knowledge graph
- Multilingual support

---

## Version Numbering

- **Major version**: Major architectural changes or incompatible API changes
- **Minor version**: New features, backward compatible
- **Patch version**: Bug fixes, backward compatible

Example:
- 1.0.0: First stable release
- 1.1.0: Add a recommendation system
- 1.1.1: Fix a recommendation system bug
- 2.0.0: Rebuild the architecture
