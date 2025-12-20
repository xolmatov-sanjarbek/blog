class User < ApplicationRecord
  has_secure_password
  has_one_attached :image
  has_many :sessions, dependent: :destroy
  validates :username, uniqueness: true
  has_many :posts

  normalizes :email_address, with: ->(e) { e.strip.downcase }
end
