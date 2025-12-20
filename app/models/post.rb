class Post < ApplicationRecord
  extend FriendlyId
  has_one_attached :image
  has_rich_text :body
  friendly_id :title, use: :slugged
  belongs_to :user
end
