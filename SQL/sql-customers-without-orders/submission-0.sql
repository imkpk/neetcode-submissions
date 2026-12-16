-- Write your query below
-- select name from customers as c LEFT JOIN orders as o ON c.id= o.customer_id WHERE o.customer_id IS NULL;
select name from customers c where not exists(
    select * from orders o where c.id= o.customer_id
)