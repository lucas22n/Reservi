"use client";

import Image from "next/image";
import 'bootstrap/dist/css/bootstrap.min.css';
import Link from 'next/link';
import { useState } from 'react';


export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" href="/">
          CorteTurro
        </Link>

        <button
          className="navbar-toggler"
          type="button"

        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse}`}>
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" href="/reservas">
                Reservas
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/servicios">
                Servicios
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/contacto">
                Contacto
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
    </div>
  );
}
