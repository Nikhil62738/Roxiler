-- LOCAL DEMO ONLY. All three accounts use this bcrypt hash (password: DemoPass1!).
-- Change the demo passwords before exposing the application.
MERGE INTO users u
USING (SELECT 'admin@example.com' email FROM dual) v ON (u.email=v.email)
WHEN MATCHED THEN UPDATE SET name='Avery Morgan Local Administrator',password_hash='$2a$12$AEq4cMybdc6HW5lvjKacO..I1Rnu50QJqPwwrW2.3zT8vtbl4wMju',address='Central district',role='ADMIN'
WHEN NOT MATCHED THEN INSERT (name,email,password_hash,address,role) VALUES ('Avery Morgan Local Administrator','admin@example.com','$2a$12$AEq4cMybdc6HW5lvjKacO..I1Rnu50QJqPwwrW2.3zT8vtbl4wMju','Central district','ADMIN');

MERGE INTO users u
USING (SELECT 'user@example.com' email FROM dual) v ON (u.email=v.email)
WHEN MATCHED THEN UPDATE SET name='Jordan Taylor Neighbourhood Member',password_hash='$2a$12$AEq4cMybdc6HW5lvjKacO..I1Rnu50QJqPwwrW2.3zT8vtbl4wMju',address='North district',role='USER'
WHEN NOT MATCHED THEN INSERT (name,email,password_hash,address,role) VALUES ('Jordan Taylor Neighbourhood Member','user@example.com','$2a$12$AEq4cMybdc6HW5lvjKacO..I1Rnu50QJqPwwrW2.3zT8vtbl4wMju','North district','USER');

MERGE INTO users u
USING (SELECT 'owner@example.com' email FROM dual) v ON (u.email=v.email)
WHEN MATCHED THEN UPDATE SET name='Casey Riley Independent Shop Owner',password_hash='$2a$12$AEq4cMybdc6HW5lvjKacO..I1Rnu50QJqPwwrW2.3zT8vtbl4wMju',address='West district',role='STORE_OWNER'
WHEN NOT MATCHED THEN INSERT (name,email,password_hash,address,role) VALUES ('Casey Riley Independent Shop Owner','owner@example.com','$2a$12$AEq4cMybdc6HW5lvjKacO..I1Rnu50QJqPwwrW2.3zT8vtbl4wMju','West district','STORE_OWNER');

MERGE INTO stores s
USING (SELECT 'hello@fernfinch.example' email FROM dual) v ON (s.email=v.email)
WHEN MATCHED THEN UPDATE SET name='Fern & Finch Grocer',address='18 Market Lane',owner_id=(SELECT user_id FROM users WHERE email='owner@example.com')
WHEN NOT MATCHED THEN INSERT (name,email,address,owner_id) VALUES ('Fern & Finch Grocer','hello@fernfinch.example','18 Market Lane',(SELECT user_id FROM users WHERE email='owner@example.com'));

MERGE INTO ratings r
USING (SELECT u.user_id user_id,s.store_id store_id FROM users u CROSS JOIN stores s WHERE u.email='user@example.com' AND s.email='hello@fernfinch.example') v
ON (r.user_id=v.user_id AND r.store_id=v.store_id)
WHEN MATCHED THEN UPDATE SET rating=5,updated_at=CURRENT_TIMESTAMP
WHEN NOT MATCHED THEN INSERT (user_id,store_id,rating) VALUES (v.user_id,v.store_id,5);
COMMIT;

