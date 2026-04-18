using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace MovieApi.Models;

[Table("movies")]
public class Movie
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    [Column("id")]
    public int Id { get; set; }

    [Column("name")]
    [Required]
    public string Name { get; set; } = string.Empty;

    [Column("releaseyear")]
    public DateTime? ReleaseYear { get; set; }

    [Column("gender")]
    public string Gender { get; set; } = string.Empty;

    [Column("duration")]
    public TimeSpan Duration { get; set; }

    [Column("fkdirector")]
    public string FKDirector { get; set; } = string.Empty;

    [ForeignKey("FKDirector")]
    [JsonIgnore] // Clave para evitar el error 400 en Thunder Client
    public virtual Director? Director { get; set; }
}