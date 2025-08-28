--Roles
INSERT INTO roles (name, description, created_at, updated_at)
VALUES ('SUPER_ADMIN', 'Super administrador', DEFAULT, DEFAULT);

INSERT INTO roles (name, description, created_at, updated_at)
VALUES ('TEACHER', 'Who is teach the lessons', DEFAULT, DEFAULT);

INSERT INTO roles (name, description, created_at, updated_at)
VALUES ('STUDENT', 'Who is learning', DEFAULT, DEFAULT);

-- -- USER ADMIN
-- -- email: admin@example.com
-- -- password: Admin1234$
-- INSERT INTO dbo.accounts ( email, password, recovery_token, refresh_token, is_active,
--                              created_at, updated_at)
-- VALUES ( 'admin@example.com', '$2b$10$3qJDgozLLymJ/rZZxKsEBeUzyUYg3mhcTsm8/gDv6kLfJ.c15Mafu', null,
--         '$2b$10$0HAaRMMoGKdO1ZovULT9k.ZNFTQqViEKcIbtM3j0Pl9mL1bJSxZTu', 1, '2023-04-20 16:08:12.250113 +00:00',
--         '2023-04-20 21:05:48.110037 +00:00');

-- INSERT INTO dbo.account_role (role_id, account_id, created_at, updated_at)
-- VALUES (1, 1, '2022-12-15 17:11:55.062763 +00:00', '2022-12-15 17:11:55.062763 +00:00');

-- INSERT INTO dbo.users (id,  first_name, last_name, phone_number,
--                           avatar, created_at, updated_at)
-- VALUES (1,  'Admin', 'Heavy', '0967292548',
--         'https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png',
--         '2022-12-15 17:12:24.528546 +00:00', '2022-12-15 17:12:24.528546 +00:00');
