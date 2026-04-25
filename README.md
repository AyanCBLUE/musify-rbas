# 🎧 Musify RBAS
### *Production-Ready Audio Streaming Infrastructure with Granular Authorization*

<div align="center">

[![Node.js](https://img.shields.io/badge/Runtime-Node.js_18.x-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Framework-Express_5.x-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB_9.x-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![JWT](https://img.shields.io/badge/Auth-JWT_Security-D63384?style=for-the-badge&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)

</div>

---

## 🏛️ System Design Philosophy

**Musify RBAS** is an architectural blueprint for secure media delivery. It moves beyond standard authentication by implementing a strict **Role-Based Access Control (RBAC)** engine, ensuring that administrative privileges (Artists) are mathematically decoupled from consumer access (Listeners).

### 🛠️ Core Engineering Pillars

* **⚡ High-Performance I/O:** Utilizes an asynchronous `Multer-to-Service` pipeline. By leveraging memory storage buffers, we eliminate unnecessary server-side disk writes, piping binary data directly to the **ImageKit Edge CDN**.
* **🛡️ Secure Session Orchestration:** Implements a **Stateless JWT Strategy** delivered via `HttpOnly` and `SameSite` cookies to prevent XSS and CSRF vectors.
* **🏗️ Separation of Concerns (SoC):** Following the Controller-Service-Repository pattern, business logic is abstracted into a dedicated service layer, ensuring the codebase is modular and horizontally scalable.
* **🔄 Modern Middleware Architecture:** High-order authentication guards intercept every request, enforcing the **Principle of Least Privilege (PoLP)** across the API surface.

---

## 🛠️ The Tech Stack

| Domain | Technology | Implementation Detail |
| :--- | :--- | :--- |
| **Runtime** | Node.js (LTS) | Event-driven, non-blocking architecture. |
| **Framework** | Express 5.x | Utilizing native Promise support for robust error handling. |
| **Database** | MongoDB | Document-oriented storage with optimized Mongoose schemas. |
| **Auth** | JWT + Bcryptjs | 10-round salt hashing with stateless token validation. |
| **CDN/Cloud** | ImageKit.io SDK | Automated media optimization and global asset delivery. |

---

## 📡 API Architecture

### 🔑 Identity Management (`/api/auth`)
| Method | Endpoint | Access | Logic |
| :--- | :--- | :--- | :--- |
| `POST` | `/register` | Public | Atomic user creation with Role assignment. |
| `POST` | `/login` | Public | Credential verification & Cookie injection. |

### 🎙️ Resource Management (`/api/music`)
| Method | Endpoint | Authorization | Logic |
| :--- | :--- | :--- | :--- |
| `POST` | `/upload` | **Artist** | Stream audio buffer ➔ Cloud Storage. |
| `POST` | `/album` | **Artist** | Relational mapping of Track IDs to Album entities. |
| `GET` | `/all-musics`| Public | Fetching metadata with Artist `.populate()`. |

---

## 📂 Internal Directory Schema

```text
src/
├── controllers/    # Request orchestration & HTTP status management
├── db/             # Connection pooling logic
├── middleware/     # The RBAC Security Guard (authArtist)
├── models/         # Relational Schemas (User ➔ Artist ➔ Album)
├── routes/         # Semantic RESTful endpoint definitions
├── services/       # Third-party integrations & Cloud logic
└── app.js          # App initialization & middleware pipeline
```

---

## ⚙️ Deployment Strategy

### 1. Environment Configuration
Create a `.env` file in the root directory. **Note:** Do not commit this to version control.
```env
PORT=3000
MONGO_URI=your_mongodb_cluster_uri
JWT_SECRET=your_secure_rsa_key
IMAGEKIT_PRIVATE_KEY=your_service_key
```

### 2. Launch Sequence
```bash
# Install production & development dependencies
npm install

# Boot server in development mode
npm run dev
```

---

## 👨‍💻 Lead Engineer
**Ayan Chatterjee** *Computer Applications Scholar | Backend Systems Specialist*

[**Connect on X (TelosOfOne__)**](https://x.com/TelosOfOne__) • [**GitHub Portfolio**](https://github.com/AyanCBLUE)

---
> "Architecture is about the important stuff. Whatever that is." — *Musify RBAS is built on that principle.*