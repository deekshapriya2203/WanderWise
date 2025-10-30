`meat``admin``performance_schema``cabs``admin`
PORT LONGTEXT, hospitalemail VARCHAR(50), email VARCHAR(50), PRIMARY KEY (id));
 
 
CREATE TABLE reports (
    id INTEGER NOT NULL AUTO_INCREMENT,
    about VARCHAR(255),
    report_date DATE, -- Assuming you want to store dates, changed from STRING to DATE
    docname VARCHAR(255),
    report LONGTEXT,
    hospitalemail VARCHAR(50),
    email VARCHAR(50),`bookings`
    PRIMARY KEY (id),
    FOREIGN KEY (hospitalemail) REFERENCES hospital(hospitalemail), -- Example of foreign key constraint
    FOREIGN KEY (email) REFERENCES USER(email) -- Example of foreign key constraint
);
SELECT * FROM ADMIN;
SELECT * FROM reports;
SELECT * FROM hospital;
SELECT * FROM QUERY;
SELECT * FROM USER;
select * from category;
select * from doctor;

select hospitalname from hospital;

CREATE SEQUENCE user  START 1;

drop table doctor;
drop table query;
drop table user;`cmtmdata``cmtmdata``cmtmdata`
drop table hospital;
drop table reports;