module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    name: DataTypes.STRING,
    email: DataTypes.STRING,
  }, { tableName: 'users', timestamps: true });

  User.associate = (models) => {
    User.hasMany(models.ChatSession, { foreignKey: 'user_id' });
  };

  return User;
};
