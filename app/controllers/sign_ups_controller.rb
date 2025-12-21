class SignUpsController < ApplicationController
  allow_unauthenticated_access only: %i[ show create ]

  def show
    @user = User.new
  end

  def create
    @user = User.new(sign_up_params)
    if @user.save
      start_new_session_for(@user)
      redirect_to root_path
    else
      render :show, status: :unprocessable_entity
    end
  end

  private
    def sign_up_params
      params.expect(user: [ :username, :email_address, :password, :image ])
    end
end
