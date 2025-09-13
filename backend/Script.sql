--
-- PostgreSQL database dump
--

-- Dumped from database version 17.4
-- Dumped by pg_dump version 17.4

-- Started on 2025-04-13 11:12:28

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- TOC entry 6 (class 2615 OID 16388)
-- Name: inf1013_j3; Type: SCHEMA; Schema: -; Owner: postgres
--

CREATE SCHEMA inf1013_j3;


ALTER SCHEMA inf1013_j3 OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 218 (class 1259 OID 16611)
-- Name: albums; Type: TABLE; Schema: inf1013_j3; Owner: postgres
--

CREATE TABLE inf1013_j3.albums (
                                   id character varying(255) NOT NULL,
                                   annee integer NOT NULL,
                                   name character varying(255)
);


ALTER TABLE inf1013_j3.albums OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 16618)
-- Name: historiques; Type: TABLE; Schema: inf1013_j3; Owner: postgres
--

CREATE TABLE inf1013_j3.historiques (
                                        user_id integer NOT NULL,
                                        titre_id character varying(255) NOT NULL
);


ALTER TABLE inf1013_j3.historiques OWNER TO postgres;

--
-- TOC entry 220 (class 1259 OID 16621)
-- Name: playlist_titres; Type: TABLE; Schema: inf1013_j3; Owner: postgres
--

CREATE TABLE inf1013_j3.playlist_titres (
                                            playlist_id character varying(255) NOT NULL,
                                            titre_id character varying(255) NOT NULL
);


ALTER TABLE inf1013_j3.playlist_titres OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 16628)
-- Name: playlists; Type: TABLE; Schema: inf1013_j3; Owner: postgres
--

CREATE TABLE inf1013_j3.playlists (
                                      id character varying(255) NOT NULL,
                                      nom character varying(255),
                                      user_id integer
);


ALTER TABLE inf1013_j3.playlists OWNER TO postgres;

--
-- TOC entry 222 (class 1259 OID 16635)
-- Name: sauvegardes; Type: TABLE; Schema: inf1013_j3; Owner: postgres
--

CREATE TABLE inf1013_j3.sauvegardes (
                                        user_id integer NOT NULL,
                                        titre_id character varying(255) NOT NULL
);


ALTER TABLE inf1013_j3.sauvegardes OWNER TO postgres;

--
-- TOC entry 223 (class 1259 OID 16638)
-- Name: titre_rate; Type: TABLE; Schema: inf1013_j3; Owner: postgres
--

CREATE TABLE inf1013_j3.titre_rate (
                                       titre_id character varying(255) NOT NULL,
                                       rate integer
);


ALTER TABLE inf1013_j3.titre_rate OWNER TO postgres;

--
-- TOC entry 224 (class 1259 OID 16641)
-- Name: titres; Type: TABLE; Schema: inf1013_j3; Owner: postgres
--

CREATE TABLE inf1013_j3.titres (
                                   id character varying(255) NOT NULL,
                                   annee integer NOT NULL,
                                   artiste_name character varying(255),
                                   audio_path character varying(255),
                                   description character varying(255),
                                   genre character varying(255),
                                   name character varying(255),
                                   nom_fichier character varying(255),
                                   nom_image character varying(255),
                                   vue integer NOT NULL,
                                   album_id character varying(255)
);


ALTER TABLE inf1013_j3.titres OWNER TO postgres;

--
-- TOC entry 226 (class 1259 OID 16649)
-- Name: users; Type: TABLE; Schema: inf1013_j3; Owner: postgres
--

CREATE TABLE inf1013_j3.users (
                                  id integer NOT NULL,
                                  age integer NOT NULL,
                                  avatar character varying(255),
                                  fullname character varying(255),
                                  password character varying(255),
                                  prenom character varying(255),
                                  role character varying(255),
                                  sex character varying(255),
                                  telephone BIGINT NOT NULL,
                                  user_email character varying(255),
                                  user_name character varying(255)
);


ALTER TABLE inf1013_j3.users OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 16648)
-- Name: users_id_seq; Type: SEQUENCE; Schema: inf1013_j3; Owner: postgres
--

ALTER TABLE inf1013_j3.users ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME inf1013_j3.users_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
    );


--
-- TOC entry 4834 (class 0 OID 16611)
-- Dependencies: 218
-- Data for Name: albums; Type: TABLE DATA; Schema: inf1013_j3; Owner: postgres
--

COPY inf1013_j3.albums (id, annee, name) FROM stdin;
a9132d3b-502b-4d6e-a4f2-d582c36d66bd	2025	Album Rock
2e73f581-5c9b-4398-affb-37549450e366	2024	Album Jazz
\.


--
-- TOC entry 4835 (class 0 OID 16618)
-- Dependencies: 219
-- Data for Name: historiques; Type: TABLE DATA; Schema: inf1013_j3; Owner: postgres
--

COPY inf1013_j3.historiques (user_id, titre_id) FROM stdin;
\.


--
-- TOC entry 4836 (class 0 OID 16621)
-- Dependencies: 220
-- Data for Name: playlist_titres; Type: TABLE DATA; Schema: inf1013_j3; Owner: postgres
--

COPY inf1013_j3.playlist_titres (playlist_id, titre_id) FROM stdin;
\.


--
-- TOC entry 4837 (class 0 OID 16628)
-- Dependencies: 221
-- Data for Name: playlists; Type: TABLE DATA; Schema: inf1013_j3; Owner: postgres
--

COPY inf1013_j3.playlists (id, nom, user_id) FROM stdin;
67bcc0d1-6a35-4dd4-a35d-c8c616568887	zouk	7
ba0f5c1d-fd5a-4796-ae08-b202ebb859e5	rock	7
bedba6eb-3f9d-4c3d-83f8-6d89b2d4d110	AfroBeat	7
\.


--
-- TOC entry 4838 (class 0 OID 16635)
-- Dependencies: 222
-- Data for Name: sauvegardes; Type: TABLE DATA; Schema: inf1013_j3; Owner: postgres
--

COPY inf1013_j3.sauvegardes (user_id, titre_id) FROM stdin;
7	559a440c-80e0-4cc3-8b31-14de8c742333
\.


--
-- TOC entry 4839 (class 0 OID 16638)
-- Dependencies: 223
-- Data for Name: titre_rate; Type: TABLE DATA; Schema: inf1013_j3; Owner: postgres
--

COPY inf1013_j3.titre_rate (titre_id, rate) FROM stdin;
\.


--
-- TOC entry 4840 (class 0 OID 16641)
-- Dependencies: 224
-- Data for Name: titres; Type: TABLE DATA; Schema: inf1013_j3; Owner: postgres
--

COPY inf1013_j3.titres (id, annee, artiste_name, audio_path, description, genre, name, nom_fichier, nom_image, vue, album_id) FROM stdin;
72cb72b6-3a3b-4a3d-afde-747034c650ca	2025	Artiste Indépendant	audio1.mp3	Un titre sans album	Rock	Titre Libre 1	audio1.mp3	audio1	157	\N
559a440c-80e0-4cc3-8b31-14de8c742333	2024	Musicien Solo	audio2.mp3	Un autre titre libre	Jazz	Titre Libre 2	audio2.mp3	audio2	345	\N
1aab5405-c2ee-44cf-aa19-58e691aa3fc3	2025	Band A	rock1.mp3	Un classique rock	Rock	Rock Anthem	rock1.mp3	rock1	2340	a9132d3b-502b-4d6e-a4f2-d582c36d66bd
c3bb5700-c3d0-4cc7-920a-4f325e5176c5	2025	Band A	rock2.mp3	Solo épique	Rock	Guitar Solo	rock2.mp3	rock2	46723	a9132d3b-502b-4d6e-a4f2-d582c36d66bd
72fa7e51-2217-4001-8cea-fb8018431506	2025	Band A	rock3.mp3	Batteur en feu	Rock	Drums Madness	rock3.mp3	rock3	72625	a9132d3b-502b-4d6e-a4f2-d582c36d66bd
dd5f5a38-25c5-4acd-a0f0-632fdf634be5	2025	Band A	rock4.mp3	Dernier morceau puissant	Rock	Final Act	rock4.mp3	rock4	42322	a9132d3b-502b-4d6e-a4f2-d582c36d66bd
ef48d728-dfbc-44b4-83cb-bc1e8effe9d5	2024	Quartet B	jazz1.mp3	Ambiance feutrée	Jazz	Smooth Jazz	jazz1.mp3	jazz1	2340	2e73f581-5c9b-4398-affb-37549450e366
14cb315a-f02c-475a-9862-898c829395ab	2025	Quartet B	jazz2.mp3	Solo de sax incroyable	Jazz	Saxophone Dreams	jazz2.mp3	jazz2	4242	2e73f581-5c9b-4398-affb-37549450e366
38cb92bb-8254-41fb-8c42-a5218fecd9b1	2024	Quartet B	jazz3.mp3	Impro de piano magique	Jazz	Piano Flow	jazz3.mp3	jazz3	86764	2e73f581-5c9b-4398-affb-37549450e366
4615d55b-9c0b-4e23-bfa9-90090bbac34e	2024	Quartet B	jazz4.mp3	Rythme entraînant	Jazz	Double Bass Groove	jazz4.mp3	jazz4	71600	2e73f581-5c9b-4398-affb-37549450e366
33c631fe-ec33-4169-99dc-83e8b74d6c39	2023	DJ Mystère	audio3.mp3	Titre expérimental	Électronique	Titre Libre 3	audio3.mp3	audio3	28	\N
19eef754-d3a2-41bf-95b4-5b0d56ccb151	2022	Guitariste Talentueux	audio4.mp3	Un bon morceau acoustique	Acoustique	Titre Libre 4	audio4.mp3	audio4	12304	\N
aebd8a9c-3065-413b-a71b-a0782c2757d6	2021	Chanteur Étoile	audio5.mp3	Titre pop entraînant	Pop	Titre Libre 5	audio5.mp3	audio5	67012	\N
\.


--
-- TOC entry 4842 (class 0 OID 16649)
-- Dependencies: 226
-- Data for Name: users; Type: TABLE DATA; Schema: inf1013_j3; Owner: postgres
--

COPY inf1013_j3.users (id, age, avatar, fullname, password, prenom, role, sex, telephone, user_email, user_name) FROM stdin;
7	26		Ndele Romi	1234	Romi	artist	M	1111222	ndele@abc.com	ndele
\.


--
-- TOC entry 4848 (class 0 OID 0)
-- Dependencies: 225
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: inf1013_j3; Owner: postgres
--

SELECT pg_catalog.setval('inf1013_j3.users_id_seq', 7, true);


--
-- TOC entry 4671 (class 2606 OID 16617)
-- Name: albums albums_pkey; Type: CONSTRAINT; Schema: inf1013_j3; Owner: postgres
--

ALTER TABLE ONLY inf1013_j3.albums
    ADD CONSTRAINT albums_pkey PRIMARY KEY (id);


--
-- TOC entry 4673 (class 2606 OID 16627)
-- Name: playlist_titres playlist_titres_pkey; Type: CONSTRAINT; Schema: inf1013_j3; Owner: postgres
--

ALTER TABLE ONLY inf1013_j3.playlist_titres
    ADD CONSTRAINT playlist_titres_pkey PRIMARY KEY (playlist_id, titre_id);


--
-- TOC entry 4675 (class 2606 OID 16634)
-- Name: playlists playlists_pkey; Type: CONSTRAINT; Schema: inf1013_j3; Owner: postgres
--

ALTER TABLE ONLY inf1013_j3.playlists
    ADD CONSTRAINT playlists_pkey PRIMARY KEY (id);


--
-- TOC entry 4677 (class 2606 OID 16647)
-- Name: titres titres_pkey; Type: CONSTRAINT; Schema: inf1013_j3; Owner: postgres
--

ALTER TABLE ONLY inf1013_j3.titres
    ADD CONSTRAINT titres_pkey PRIMARY KEY (id);


--
-- TOC entry 4679 (class 2606 OID 16655)
-- Name: users users_pkey; Type: CONSTRAINT; Schema: inf1013_j3; Owner: postgres
--

ALTER TABLE ONLY inf1013_j3.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- TOC entry 4682 (class 2606 OID 16671)
-- Name: playlist_titres fk255gm6ph3sd90i6a1alivh6py; Type: FK CONSTRAINT; Schema: inf1013_j3; Owner: postgres
--

ALTER TABLE ONLY inf1013_j3.playlist_titres
    ADD CONSTRAINT fk255gm6ph3sd90i6a1alivh6py FOREIGN KEY (playlist_id) REFERENCES inf1013_j3.playlists(id);


--
-- TOC entry 4687 (class 2606 OID 16691)
-- Name: titre_rate fk8b9vt1l5stl0iv9942v1g3mml; Type: FK CONSTRAINT; Schema: inf1013_j3; Owner: postgres
--

ALTER TABLE ONLY inf1013_j3.titre_rate
    ADD CONSTRAINT fk8b9vt1l5stl0iv9942v1g3mml FOREIGN KEY (titre_id) REFERENCES inf1013_j3.titres(id);


--
-- TOC entry 4680 (class 2606 OID 16661)
-- Name: historiques fk9j5483js1mnm5cbrsjcy7bxr0; Type: FK CONSTRAINT; Schema: inf1013_j3; Owner: postgres
--

ALTER TABLE ONLY inf1013_j3.historiques
    ADD CONSTRAINT fk9j5483js1mnm5cbrsjcy7bxr0 FOREIGN KEY (user_id) REFERENCES inf1013_j3.users(id);


--
-- TOC entry 4685 (class 2606 OID 16681)
-- Name: sauvegardes fkb2alkt3m1pwgcnp1209u71hng; Type: FK CONSTRAINT; Schema: inf1013_j3; Owner: postgres
--

ALTER TABLE ONLY inf1013_j3.sauvegardes
    ADD CONSTRAINT fkb2alkt3m1pwgcnp1209u71hng FOREIGN KEY (titre_id) REFERENCES inf1013_j3.titres(id);


--
-- TOC entry 4688 (class 2606 OID 16696)
-- Name: titres fkf2ncxm0lo35hnxb524u9f8uji; Type: FK CONSTRAINT; Schema: inf1013_j3; Owner: postgres
--

ALTER TABLE ONLY inf1013_j3.titres
    ADD CONSTRAINT fkf2ncxm0lo35hnxb524u9f8uji FOREIGN KEY (album_id) REFERENCES inf1013_j3.albums(id);


--
-- TOC entry 4686 (class 2606 OID 16686)
-- Name: sauvegardes fkk48sexvxmaf0v9gtdx96dey7v; Type: FK CONSTRAINT; Schema: inf1013_j3; Owner: postgres
--

ALTER TABLE ONLY inf1013_j3.sauvegardes
    ADD CONSTRAINT fkk48sexvxmaf0v9gtdx96dey7v FOREIGN KEY (user_id) REFERENCES inf1013_j3.users(id);


--
-- TOC entry 4681 (class 2606 OID 16656)
-- Name: historiques fkppctkrqg1d40lycv6v80ryabh; Type: FK CONSTRAINT; Schema: inf1013_j3; Owner: postgres
--

ALTER TABLE ONLY inf1013_j3.historiques
    ADD CONSTRAINT fkppctkrqg1d40lycv6v80ryabh FOREIGN KEY (titre_id) REFERENCES inf1013_j3.titres(id);


--
-- TOC entry 4683 (class 2606 OID 16666)
-- Name: playlist_titres fkqrtyv33i5bxq9j4lretp23vxn; Type: FK CONSTRAINT; Schema: inf1013_j3; Owner: postgres
--

ALTER TABLE ONLY inf1013_j3.playlist_titres
    ADD CONSTRAINT fkqrtyv33i5bxq9j4lretp23vxn FOREIGN KEY (titre_id) REFERENCES inf1013_j3.titres(id);


--
-- TOC entry 4684 (class 2606 OID 16676)
-- Name: playlists fktgjwvfg23v990xk7k0idmqbrj; Type: FK CONSTRAINT; Schema: inf1013_j3; Owner: postgres
--

ALTER TABLE ONLY inf1013_j3.playlists
    ADD CONSTRAINT fktgjwvfg23v990xk7k0idmqbrj FOREIGN KEY (user_id) REFERENCES inf1013_j3.users(id);


-- Completed on 2025-04-13 11:12:28

--
-- PostgreSQL database dump complete
--

