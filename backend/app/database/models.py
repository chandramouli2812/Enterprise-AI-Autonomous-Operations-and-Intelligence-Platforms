from sqlalchemy import Column, Integer, String
from database.database import Base

class Organization(Base):

    __tablename__ = 'organizations'

    id = Column(Integer, primary_key=True)
    name = Column(String)

class User(Base):

    __tablename__ = 'users'

    id = Column(Integer, primary_key=True)
    email = Column(String)
    role = Column(String)