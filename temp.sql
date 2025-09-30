CREATE TABLE GoodsCategory(
    CategoryID integer primary key ,
    CategoryName varchar(30) not null unique
)
CREATE TABLE Maker(
    MakerID integer primary key ,
    MakerName varchar(30) not null unique,
    MakerURL varchar(50) null
)
CREATE TABLE Goods(
    GoodsID integer primary key,
    GoodsName varchar(40) not null unique,
    Price int null ,
    CostPrice int not null,
    Stock int not null,
    CategoryID int not null,
    MakerID int not null,
    FOREIGN KEY (CategoryID) REFERENCES GoodsCategory(CategoryID),
    FOREIGN KEY (MakerID) REFERENCES Maker(MakerID)
)
CREATE TABLE Customer(
    CustomerID integer primary key,
    CustomerName varchar(30) not null,
    Address varchar(255) not null,
    Tel varchar(20) null,
    EMail varchar(100) not null unique,
    CardNumber varchar(20) null,
    Password varchar(10) not null
)

CREATE TABLE GoodsOrder(
    OrderID int primary key,
    CustomerID int not null,
    orderDate timestamp not null default current_timestamp,
    Pay int not null default 3,
    CHECK (Pay >= 1 AND Pay <= 4),
    FOREIGN KEY(CustomerID) REFERENCES Customer(CustomerID)
)
CREATE TABLE GoodsOrderDetail(
    OrderID int not null,
    GoodsID int not null,
    PRIMARY KEY (OrderID,GoodsID),
    OrderAmount int ,
    CHECK (OrderAmount >= 1),
    FOREIGN KEY(OrderID) REFERENCES GoodsOrder(OrderID),
    FOREIGN KEY(GoodsID) REFERENCES Goods(GoodsID)
)
CREATE TABLE ShoppingCart(
    SessionID varchar(32) not null,
    GoodsID int not null,
    PRIMARY KEY(SessionID,GoodsID),
    CartAmount int not null,
    FOREIGN KEY(GoodsID) REFERENCES Goods(GoodsID)
)
